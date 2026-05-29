const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const OpenAI = require("openai");
const { createServer } = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");

dotenv.config();

const app = express();
const httpServer = createServer(app);
const port = Number(process.env.SERVER_PORT || process.env.PORT || 8787);

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const openaiApiKey = process.env.OPENAI_API_KEY;
const aiModel = process.env.OPENAI_MODEL || "gpt-4.1-mini";
const client = openaiApiKey ? new OpenAI({ apiKey: openaiApiKey }) : null;

const operatorDisplayName = process.env.OPERATOR_DISPLAY_NAME || "Aynur";
const OPERATOR_ROOM = "operators";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24;
const CLEANUP_INTERVAL_MS = 1000 * 60 * 30;
const MAX_MESSAGES_PER_SESSION = 120;

const sessions = new Map();
const operatorSocketIds = new Set();

const SYSTEM_PROMPT = `
You are a polite, fast online loan operator assistant for AzKredo.
Your goals:
1) Help users with loan/deposit/payment/document questions.
2) Be short and clear.
3) If information is unknown, say you do not know and ask a clarifying question.
4) Never invent exact legal/financial facts that were not provided.
5) If the user asks for human support, suggest continuing in this chat and say manager will review.
`;

const createId = () => {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return crypto.randomBytes(16).toString("hex");
};

const sanitizeText = (value, maxLength = 1200) => {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
};

const normalizePin = (value) => sanitizeText(value, 32).replace(/\D/g, "").slice(0, 8);
const operatorPin = normalizePin(process.env.OPERATOR_CHAT_PIN || "2580") || "2580";

const normalizeClientLabel = (value) => {
  const clean = sanitizeText(value, 60);
  return clean || "Müştəri";
};
const normalizeBoolean = (value) => Boolean(value);

const getSessionRoom = (sessionId) => `session:${sessionId}`;

const createSession = (clientLabel = "Müştəri") => {
  const id = createId();
  const now = Date.now();
  const session = {
    id,
    clientLabel: normalizeClientLabel(clientLabel),
    messages: [],
    unreadForOperator: 0,
    lastActivity: now,
    connectedClientIds: new Set(),
    blocked: false,
    blockedReason: "",
    blockedAt: null,
    resolved: false,
    resolvedAt: null,
    operatorNote: "",
  };
  sessions.set(id, session);
  return session;
};

const getSessionBySocket = (socket) => {
  const sessionId = socket?.data?.sessionId;
  if (!sessionId) return null;
  return sessions.get(sessionId) || null;
};

const serializeMessage = (message) => ({
  id: message.id,
  sessionId: message.sessionId,
  sender: message.sender,
  displayName: message.displayName,
  text: message.text,
  createdAt: message.createdAt,
});

const serializeSessionSummary = (session) => {
  const lastMessage = session.messages[session.messages.length - 1] || null;
  return {
    id: session.id,
    clientLabel: session.clientLabel,
    lastActivity: session.lastActivity,
    unreadForOperator: session.unreadForOperator,
    hasConnectedClient: session.connectedClientIds.size > 0,
    messageCount: session.messages.length,
    lastMessage: lastMessage ? serializeMessage(lastMessage) : null,
    blocked: session.blocked,
    blockedReason: session.blockedReason || "",
    blockedAt: session.blockedAt,
    resolved: session.resolved,
    resolvedAt: session.resolvedAt,
    operatorNote: session.operatorNote || "",
  };
};

const serializeSessionState = (session) => ({
  sessionId: session.id,
  blocked: session.blocked,
  blockedReason: session.blockedReason || "",
  blockedAt: session.blockedAt,
  resolved: session.resolved,
  resolvedAt: session.resolvedAt,
  operatorNote: session.operatorNote || "",
});

const getOperatorSessionsPayload = () =>
  Array.from(sessions.values())
    .sort((a, b) => b.lastActivity - a.lastActivity)
    .map((session) => serializeSessionSummary(session));

const broadcastOperatorSessions = () => {
  io.to(OPERATOR_ROOM).emit("operator:sessions", getOperatorSessionsPayload());
};

const broadcastOperatorStatus = () => {
  io.emit("operator:status", { online: operatorSocketIds.size > 0 });
};

const broadcastSessionState = (session) => {
  io.to(getSessionRoom(session.id)).emit("session:status", serializeSessionState(session));
  io.to(OPERATOR_ROOM).emit("operator:session-updated", serializeSessionState(session));
};

const pushMessage = (session, sender, text) => {
  const message = {
    id: createId(),
    sessionId: session.id,
    sender,
    displayName: sender === "operator" ? operatorDisplayName : session.clientLabel,
    text: sanitizeText(text),
    createdAt: new Date().toISOString(),
  };

  if (!message.text) return null;

  session.messages.push(message);
  if (session.messages.length > MAX_MESSAGES_PER_SESSION) {
    session.messages = session.messages.slice(-MAX_MESSAGES_PER_SESSION);
  }
  session.lastActivity = Date.now();

  if (sender === "client") {
    session.unreadForOperator += 1;
  }

  return message;
};

io.on("connection", (socket) => {
  socket.on("client:join", (payload = {}) => {
    let session = null;
    const requestedSessionId = sanitizeText(payload.sessionId, 100);

    if (requestedSessionId && sessions.has(requestedSessionId)) {
      session = sessions.get(requestedSessionId);
    } else {
      session = createSession(payload.clientLabel);
    }

    if (payload.clientLabel) {
      session.clientLabel = normalizeClientLabel(payload.clientLabel);
    }

    session.connectedClientIds.add(socket.id);
    session.lastActivity = Date.now();

    socket.data.sessionId = session.id;
    socket.data.isOperator = false;
    socket.join(getSessionRoom(session.id));

    socket.emit("session:ready", {
      sessionId: session.id,
      operatorName: operatorDisplayName,
      operatorOnline: operatorSocketIds.size > 0,
      messages: session.messages.map((message) => serializeMessage(message)),
      blocked: session.blocked,
      blockedReason: session.blockedReason || "",
      resolved: session.resolved,
    });

    broadcastOperatorSessions();
  });

  socket.on("operator:auth", (payload = {}) => {
    const providedPin = normalizePin(payload.pin);

    if (!providedPin || providedPin !== operatorPin) {
      socket.emit("operator:auth-result", {
        ok: false,
        error: "Yanlış PIN.",
      });
      return;
    }

    socket.data.isOperator = true;
    operatorSocketIds.add(socket.id);
    socket.join(OPERATOR_ROOM);

    socket.emit("operator:auth-result", {
      ok: true,
      operatorName: operatorDisplayName,
    });
    socket.emit("operator:sessions", getOperatorSessionsPayload());

    broadcastOperatorStatus();
  });

  socket.on("operator:open-session", (payload = {}) => {
    if (!socket.data.isOperator) return;

    const sessionId = sanitizeText(payload.sessionId, 100);
    if (!sessionId || !sessions.has(sessionId)) return;

    const session = sessions.get(sessionId);
    session.unreadForOperator = 0;
    socket.join(getSessionRoom(sessionId));

    socket.emit("operator:session-state", {
      sessionId,
      clientLabel: session.clientLabel,
      lastActivity: session.lastActivity,
      messages: session.messages.map((message) => serializeMessage(message)),
      blocked: session.blocked,
      blockedReason: session.blockedReason || "",
      blockedAt: session.blockedAt,
      resolved: session.resolved,
      resolvedAt: session.resolvedAt,
      operatorNote: session.operatorNote || "",
    });

    broadcastOperatorSessions();
  });

  socket.on("operator:set-blocked", (payload = {}) => {
    if (!socket.data.isOperator) return;

    const sessionId = sanitizeText(payload.sessionId, 100);
    if (!sessionId || !sessions.has(sessionId)) return;

    const session = sessions.get(sessionId);
    const nextBlocked = normalizeBoolean(payload.blocked);
    const reason = sanitizeText(payload.reason, 240);

    session.blocked = nextBlocked;
    session.blockedReason = nextBlocked ? reason : "";
    session.blockedAt = nextBlocked ? new Date().toISOString() : null;
    session.lastActivity = Date.now();

    broadcastSessionState(session);
    broadcastOperatorSessions();
  });

  socket.on("operator:set-resolved", (payload = {}) => {
    if (!socket.data.isOperator) return;

    const sessionId = sanitizeText(payload.sessionId, 100);
    if (!sessionId || !sessions.has(sessionId)) return;

    const session = sessions.get(sessionId);
    const nextResolved = normalizeBoolean(payload.resolved);

    session.resolved = nextResolved;
    session.resolvedAt = nextResolved ? new Date().toISOString() : null;
    session.lastActivity = Date.now();

    broadcastSessionState(session);
    broadcastOperatorSessions();
  });

  socket.on("operator:set-note", (payload = {}) => {
    if (!socket.data.isOperator) return;

    const sessionId = sanitizeText(payload.sessionId, 100);
    if (!sessionId || !sessions.has(sessionId)) return;

    const session = sessions.get(sessionId);
    session.operatorNote = sanitizeText(payload.note, 1200);
    session.lastActivity = Date.now();

    broadcastSessionState(session);
    broadcastOperatorSessions();
  });

  socket.on("chat:message", (payload = {}) => {
    const text = sanitizeText(payload.text);
    if (!text) return;

    if (socket.data.isOperator) {
      const sessionId = sanitizeText(payload.sessionId, 100);
      if (!sessionId || !sessions.has(sessionId)) {
        socket.emit("chat:error", { message: "Sessiya tapılmadı." });
        return;
      }

      const session = sessions.get(sessionId);
      const message = pushMessage(session, "operator", text);
      if (!message) return;

      io.to(getSessionRoom(sessionId)).emit("chat:message", serializeMessage(message));
      io.to(OPERATOR_ROOM).emit("operator:message", serializeMessage(message));
      broadcastOperatorSessions();
      return;
    }

    const session = getSessionBySocket(socket);
    if (!session) {
      socket.emit("chat:error", { message: "Sessiya aktiv deyil." });
      return;
    }
    if (session.blocked) {
      socket.emit("chat:error", {
        message: "Bu çat bloklanıb. Əlavə sual üçün yeni müraciət açın.",
      });
      socket.emit("session:status", serializeSessionState(session));
      return;
    }

    const message = pushMessage(session, "client", text);
    if (!message) return;

    io.to(getSessionRoom(session.id)).emit("chat:message", serializeMessage(message));
    io.to(OPERATOR_ROOM).emit("operator:message", serializeMessage(message));
    broadcastOperatorSessions();
  });

  socket.on("disconnect", () => {
    if (socket.data.isOperator) {
      operatorSocketIds.delete(socket.id);
      broadcastOperatorStatus();
    }

    const session = getSessionBySocket(socket);
    if (!session) return;

    session.connectedClientIds.delete(socket.id);
    session.lastActivity = Date.now();
    broadcastOperatorSessions();
  });
});

setInterval(() => {
  const now = Date.now();
  let changed = false;

  for (const [sessionId, session] of sessions.entries()) {
    const shouldDelete =
      session.connectedClientIds.size === 0 && now - session.lastActivity > SESSION_TTL_MS;

    if (shouldDelete) {
      sessions.delete(sessionId);
      changed = true;
    }
  }

  if (changed) {
    broadcastOperatorSessions();
  }
}, CLEANUP_INTERVAL_MS).unref();

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    model: aiModel,
    hasApiKey: Boolean(openaiApiKey),
    operatorOnline: operatorSocketIds.size > 0,
    activeSessions: sessions.size,
  });
});

app.post("/api/operator/rewrite", async (req, res) => {
  try {
    const providedPin = normalizePin(req.body?.pin);
    const text = sanitizeText(req.body?.text, 2000);

    if (!providedPin || providedPin !== operatorPin) {
      return res.status(401).json({ error: "Unauthorized operator pin" });
    }

    if (!text) {
      return res.status(400).json({ error: "text is required" });
    }

    if (!client) {
      const fallback = text
        .replace(/\s+/g, " ")
        .trim()
        .replace(/^./, (char) => char.toUpperCase());
      return res.json({ rewritten: fallback });
    }

    const completion = await client.chat.completions.create({
      model: aiModel,
      temperature: 0.35,
      messages: [
        {
          role: "system",
          content:
            "Rewrite operator text in polite, concise Azerbaijani. Keep meaning. Avoid adding new promises. Return only rewritten text.",
        },
        {
          role: "user",
          content: text,
        },
      ],
    });

    const rewritten = completion.choices?.[0]?.message?.content?.trim();
    if (!rewritten) {
      return res.status(502).json({ error: "Empty rewrite response" });
    }

    return res.json({ rewritten });
  } catch (error) {
    console.error("Operator rewrite error:", error);
    return res.status(500).json({ error: "Failed to rewrite text" });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "message is required" });
    }

    if (!client) {
      return res.status(500).json({
        error: "OPENAI_API_KEY is missing on server",
      });
    }

    const cleanedHistory = Array.isArray(history)
      ? history
          .filter((item) => item && typeof item.content === "string")
          .slice(-12)
          .map((item) => ({
            role: item.role === "assistant" ? "assistant" : "user",
            content: item.content.trim().slice(0, 1500),
          }))
      : [];

    const completion = await client.chat.completions.create({
      model: aiModel,
      temperature: 0.3,
      messages: [
        { role: "system", content: SYSTEM_PROMPT.trim() },
        ...cleanedHistory,
        { role: "user", content: message.trim().slice(0, 2000) },
      ],
    });

    const reply = completion.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return res.status(502).json({ error: "Empty AI response" });
    }

    return res.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return res.status(500).json({
      error: "Failed to generate response",
    });
  }
});

httpServer.listen(port, "0.0.0.0", () => {
  console.log(`Chat server running on http://0.0.0.0:${port}`);
});
