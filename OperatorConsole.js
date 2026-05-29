import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { io } from "socket.io-client";
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Headphones,
  KeyRound,
  Save,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
  Wand2,
  Wifi,
  WifiOff,
} from "lucide-react";

const OPERATOR_PIN_STORAGE = "azkredo_operator_pin";
const OPERATOR_AVATAR_URL =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80";
const QUICK_TEMPLATES = [
  "Salam, müraciətiniz qəbul olundu. Sizə kömək edəcəyəm.",
  "Zəhmət olmasa sualınızı daha dəqiq yazın ki, operativ cavab verim.",
  "Müraciətiniz yoxlanışa göndərildi. Qısa zamanda nəticəni paylaşacağıq.",
  "Təşəkkür edirik. Əlavə sualınız olarsa buradan yaza bilərsiniz.",
];

const normalizePin = (value) => (value || "").replace(/\D/g, "").slice(0, 8);

const getSocketUrl = () => {
  const configuredUrl = process.env.REACT_APP_CHAT_SOCKET_URL;
  if (configuredUrl) return configuredUrl;
  if (typeof window === "undefined") return "";
  const renderFallbackUrl = "https://asan-chat.onrender.com";
  if (window.location.port === "3000") {
    return `${window.location.protocol}//${window.location.hostname}:8787`;
  }
  if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    return window.location.origin;
  }
  return renderFallbackUrl;
};

const warmUpChatServer = async (baseUrl) => {
  if (!baseUrl) return;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    await fetch(`${baseUrl}/api/health`, {
      method: "GET",
      signal: controller.signal,
    });
    clearTimeout(timeout);
  } catch {
    // Ignore warmup errors; reconnect logic handles retries.
  }
};

const formatDateTime = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("az-AZ", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
  });
};

const mergeMessages = (prev, incoming) => {
  const map = new Map();
  [...prev, ...incoming].forEach((item) => {
    if (item?.id) map.set(item.id, item);
  });
  return Array.from(map.values()).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
};

const OperatorConsole = () => {
  const [pin, setPin] = useState(normalizePin(localStorage.getItem(OPERATOR_PIN_STORAGE) || ""));
  const [isConnected, setIsConnected] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [authError, setAuthError] = useState("");
  const [operatorName, setOperatorName] = useState("Aynur");
  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState("");
  const [activeMessages, setActiveMessages] = useState([]);
  const [reply, setReply] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [noteDraft, setNoteDraft] = useState("");
  const [sessionState, setSessionState] = useState({
    blocked: false,
    blockedReason: "",
    resolved: false,
    operatorNote: "",
  });
  const [panelNotice, setPanelNotice] = useState("");
  const [isSavingNote, setIsSavingNote] = useState(false);
  const [isRewriting, setIsRewriting] = useState(false);

  const socketRef = useRef(null);
  const activeSessionIdRef = useRef("");
  const pinRef = useRef(pin);
  const audioContextRef = useRef(null);
  const lastNotifiedMessageIdRef = useRef("");

  useEffect(() => {
    activeSessionIdRef.current = activeSessionId;
  }, [activeSessionId]);

  useEffect(() => {
    pinRef.current = pin;
  }, [pin]);

  const playNotificationSound = () => {
    try {
      if (typeof window === "undefined") return;
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContextClass();
      }

      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const now = ctx.currentTime;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(880, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.23);

      oscillator.connect(gain);
      gain.connect(ctx.destination);

      oscillator.start(now);
      oscillator.stop(now + 0.24);
    } catch (error) {
      console.error("Notification sound error:", error);
    }
  };

  const notifyNewClientMessage = (payload) => {
    const text = payload?.text ? String(payload.text).slice(0, 120) : "Müştəridən yeni mesaj";
    const name = payload?.displayName || "Müştəri";

    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(`${name} yazdı`, {
          body: text,
          tag: payload?.sessionId || "operator-chat-message",
        });
      } catch {
        // ignore browser notification errors
      }
    }

    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(160);
    }
  };

  useEffect(() => {
    const socketUrl = getSocketUrl();
    warmUpChatServer(socketUrl);

    const socket = io(socketUrl, {
      transports: ["polling", "websocket"],
      timeout: 120000,
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 2000,
      reconnectionDelayMax: 15000,
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      setIsConnected(true);
      setAuthError("");

      const savedPin = normalizePin(localStorage.getItem(OPERATOR_PIN_STORAGE) || "");
      if (savedPin) {
        socket.emit("operator:auth", { pin: savedPin });
      }
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
    });

    socket.on("connect_error", () => {
      setAuthError("Çata qoşulmaq alınmadı. Server oyanır, bir az gözləyin və səhifəni yeniləyin.");
    });

    socket.on("operator:auth-result", (payload = {}) => {
      if (payload.ok) {
        setIsAuthed(true);
        setAuthError("");
        setOperatorName(payload.operatorName || "Aynur");
        localStorage.setItem(OPERATOR_PIN_STORAGE, pinRef.current);
      } else {
        setIsAuthed(false);
        setAuthError(payload.error || "Giriş mümkün olmadı.");
      }
    });

    socket.on("operator:sessions", (payload = []) => {
      setSessions(Array.isArray(payload) ? payload : []);
    });

    socket.on("operator:session-state", (payload = {}) => {
      setActiveSessionId(payload.sessionId || "");
      setActiveMessages(Array.isArray(payload.messages) ? payload.messages : []);
      setSessionState({
        blocked: Boolean(payload.blocked),
        blockedReason: payload.blockedReason || "",
        resolved: Boolean(payload.resolved),
        operatorNote: payload.operatorNote || "",
      });
      setNoteDraft(payload.operatorNote || "");
    });

    socket.on("operator:session-updated", (payload = {}) => {
      if (!payload.sessionId || payload.sessionId !== activeSessionIdRef.current) return;
      setSessionState((prev) => ({
        ...prev,
        blocked: Boolean(payload.blocked),
        blockedReason: payload.blockedReason || "",
        resolved: Boolean(payload.resolved),
        operatorNote: payload.operatorNote || "",
      }));
      if (typeof payload.operatorNote === "string") {
        setNoteDraft(payload.operatorNote);
      }
    });

    socket.on("operator:message", (payload = {}) => {
      if (payload.sender === "client" && payload.id && payload.id !== lastNotifiedMessageIdRef.current) {
        lastNotifiedMessageIdRef.current = payload.id;
        playNotificationSound();
        notifyNewClientMessage(payload);
      }
      if (!payload.sessionId || payload.sessionId !== activeSessionIdRef.current) return;
      setActiveMessages((prev) => mergeMessages(prev, [payload]));
    });

    socket.on("chat:message", (payload = {}) => {
      if (!payload.sessionId || payload.sessionId !== activeSessionIdRef.current) return;
      setActiveMessages((prev) => mergeMessages(prev, [payload]));
    });

    socket.on("chat:error", (payload = {}) => {
      setPanelNotice(payload.message || "Mesaj göndərilmədi.");
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isAuthed) return;
    if (activeSessionId) return;
    if (sessions.length === 0) return;

    const first = sessions[0];
    if (first?.id) {
      socketRef.current?.emit("operator:open-session", { sessionId: first.id });
    }
  }, [isAuthed, sessions, activeSessionId]);

  const activeSession = useMemo(
    () => sessions.find((session) => session.id === activeSessionId) || null,
    [sessions, activeSessionId]
  );

  const filteredSessions = useMemo(() => {
    const query = (searchQuery || "").toLowerCase().trim();
    if (!query) return sessions;
    return sessions.filter((session) => {
      const label = String(session.clientLabel || "").toLowerCase();
      const preview = String(session.lastMessage?.text || "").toLowerCase();
      return label.includes(query) || preview.includes(query);
    });
  }, [sessions, searchQuery]);

  const handleAuth = (event) => {
    event.preventDefault();
    const cleanPin = normalizePin(pin);
    if (cleanPin.length < 4) {
      setAuthError("PIN ən azı 4 rəqəm olmalıdır.");
      return;
    }

    setAuthError("");
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
    socketRef.current?.emit("operator:auth", { pin: cleanPin });
  };

  const openSession = (sessionId) => {
    if (!sessionId) return;
    socketRef.current?.emit("operator:open-session", { sessionId });
  };

  const sendReply = () => {
    if (!reply.trim() || !activeSessionId) return;
    socketRef.current?.emit("chat:message", { sessionId: activeSessionId, text: reply.trim() });
    setReply("");
  };

  const handleToggleBlocked = () => {
    if (!activeSessionId) return;
    const nextBlocked = !sessionState.blocked;
    socketRef.current?.emit("operator:set-blocked", {
      sessionId: activeSessionId,
      blocked: nextBlocked,
      reason: nextBlocked ? "Spam və ya təhqirli mesajlar" : "",
    });
    setPanelNotice(nextBlocked ? "Müştəri bloklandı." : "Müştəri blokdan çıxarıldı.");
  };

  const handleToggleResolved = () => {
    if (!activeSessionId) return;
    const nextResolved = !sessionState.resolved;
    socketRef.current?.emit("operator:set-resolved", {
      sessionId: activeSessionId,
      resolved: nextResolved,
    });
    setPanelNotice(nextResolved ? "Sessiya həll olundu kimi işarələndi." : "Sessiya yenidən aktivdir.");
  };

  const handleSaveNote = () => {
    if (!activeSessionId) return;
    setIsSavingNote(true);
    socketRef.current?.emit("operator:set-note", {
      sessionId: activeSessionId,
      note: noteDraft,
    });
    setPanelNotice("Qeyd saxlanıldı.");
    setTimeout(() => setIsSavingNote(false), 400);
  };

  const handleRewriteWithAI = async () => {
    if (!reply.trim()) return;
    setIsRewriting(true);
    try {
      const response = await fetch(`${getSocketUrl()}/api/operator/rewrite`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pin: normalizePin(pinRef.current || pin),
          text: reply.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Rewrite failed: ${response.status}`);
      }

      const payload = await response.json();
      if (payload?.rewritten) {
        setReply(payload.rewritten);
        setPanelNotice("AI ilə mətn daha peşəkar formata salındı.");
      }
    } catch {
      setPanelNotice("AI redaktəsi alınmadı. Yenidən cəhd edin.");
    } finally {
      setIsRewriting(false);
    }
  };

  if (!isAuthed) {
    return (
      <div className="w-full max-w-md mx-auto">
        <motion.form
          onSubmit={handleAuth}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-blue-100 shadow-xl p-6 space-y-4"
        >
          <div className="text-center">
            <img
              src={OPERATOR_AVATAR_URL}
              alt="Operator avatar"
              className="w-16 h-16 mx-auto rounded-full object-cover border-4 border-blue-100 mb-3"
            />
            <h2 className="text-xl font-bold text-gray-900">Operator Paneli</h2>
            <p className="text-sm text-gray-600 mt-1">Telefon və ya PC-dən daxil olub müştərilərə cavab verin.</p>
          </div>

          <label className="block">
            <span className="text-sm font-semibold text-gray-700">Operator PIN</span>
            <div className="mt-1 relative">
              <KeyRound className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={8}
                value={pin}
                onChange={(event) => setPin(normalizePin(event.target.value))}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Məs: 2580"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">4-8 rəqəmli sadə PIN istifadə edin.</p>
          </label>

          {authError && <p className="text-sm text-red-600">{authError}</p>}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl py-3 font-semibold"
          >
            Daxil ol
          </button>

          <p className="text-xs text-gray-500 text-center">
            Bağlantı: {isConnected ? "aktiv" : "qoşulur..."}
          </p>
        </motion.form>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={OPERATOR_AVATAR_URL}
              alt={operatorName}
              className="w-10 h-10 rounded-full object-cover border border-blue-200"
            />
            <div>
              <h2 className="font-bold text-gray-900">{operatorName} - Operator Paneli</h2>
              <p className="text-xs text-gray-500">Canlı dəstək, bloklama, qeyd və AI redaktə aktivdir.</p>
            </div>
          </div>
          <div className="text-xs text-gray-600 flex items-center gap-1">
            {isConnected ? <Wifi className="w-4 h-4 text-emerald-600" /> : <WifiOff className="w-4 h-4 text-red-600" />}
            {isConnected ? "Onlayn" : "Oflayn"}
          </div>
        </div>

        <div className="grid md:grid-cols-[330px_1fr] min-h-[640px]">
          <aside className="border-r border-gray-200 bg-slate-50">
            <div className="p-3 border-b border-gray-200">
              <p className="font-semibold text-sm text-gray-700 mb-2">Sessiyalar ({sessions.length})</p>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-2.5" />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Müştəri axtar..."
                  className="w-full pl-8 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>
            </div>
            <div className="max-h-[560px] overflow-y-auto">
              {filteredSessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => openSession(session.id)}
                  className={`w-full text-left px-3 py-3 border-b border-gray-100 hover:bg-white transition-colors ${
                    activeSessionId === session.id ? "bg-white" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm text-gray-900 truncate">
                      {session.clientLabel || "Müştəri"}
                    </p>
                    <div className="flex items-center gap-1">
                      {session.resolved && (
                        <span className="text-[10px] bg-emerald-100 text-emerald-700 rounded px-1.5 py-0.5">
                          Həll
                        </span>
                      )}
                      {session.blocked && (
                        <span className="text-[10px] bg-rose-100 text-rose-700 rounded px-1.5 py-0.5">
                          Blok
                        </span>
                      )}
                      {session.unreadForOperator > 0 && (
                        <span className="text-[10px] bg-red-500 text-white rounded-full px-2 py-0.5">
                          {session.unreadForOperator}
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {session.lastMessage?.text || "Mesaj yoxdur"}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-1">{formatDateTime(session.lastActivity)}</p>
                </button>
              ))}
              {filteredSessions.length === 0 && (
                <p className="p-4 text-xs text-gray-500">Axtarışa uyğun sessiya tapılmadı.</p>
              )}
            </div>
          </aside>

          <section className="flex flex-col">
            <div className="px-4 py-3 border-b border-gray-200 text-sm text-gray-700 flex flex-wrap items-center justify-between gap-2">
              <div>
                {activeSession ? (
                  <>Aktiv müştəri: <span className="font-semibold">{activeSession.clientLabel || "Müştəri"}</span></>
                ) : (
                  "Sessiya seçin"
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleToggleBlocked}
                  disabled={!activeSessionId}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold ${
                    sessionState.blocked
                      ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                      : "bg-rose-100 text-rose-700 hover:bg-rose-200"
                  } disabled:opacity-40`}
                >
                  {sessionState.blocked ? <ShieldCheck className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                  {sessionState.blocked ? "Blokdan çıxar" : "Blokla"}
                </button>
                <button
                  onClick={handleToggleResolved}
                  disabled={!activeSessionId}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold ${
                    sessionState.resolved
                      ? "bg-amber-100 text-amber-700 hover:bg-amber-200"
                      : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                  } disabled:opacity-40`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {sessionState.resolved ? "Yenidən aç" : "Həll olundu"}
                </button>
              </div>
            </div>

            {(sessionState.blocked || sessionState.resolved || panelNotice) && (
              <div className="px-4 py-2 border-b border-gray-100 text-xs flex flex-wrap items-center gap-2 bg-slate-50">
                {sessionState.blocked && (
                  <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-100 px-2 py-1 rounded">
                    <AlertTriangle className="w-3 h-3" />
                    Blokdadır
                  </span>
                )}
                {sessionState.resolved && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2 py-1 rounded">
                    <CheckCircle2 className="w-3 h-3" />
                    Həll olunub
                  </span>
                )}
                {panelNotice && <span className="text-gray-600">{panelNotice}</span>}
              </div>
            )}

            <div className="flex-1 p-4 overflow-y-auto bg-white">
              {activeMessages.length === 0 ? (
                <p className="text-sm text-gray-500">Mesajlar burada görünəcək.</p>
              ) : (
                activeMessages.map((message) => {
                  const fromOperator = message.sender === "operator";
                  return (
                    <div key={message.id} className={`mb-3 flex ${fromOperator ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[85%] rounded-2xl px-3 py-2 ${
                          fromOperator
                            ? "bg-blue-600 text-white rounded-br-sm"
                            : "bg-slate-100 text-gray-900 rounded-bl-sm"
                        }`}
                      >
                        <div className="text-[11px] opacity-80 flex items-center gap-1 mb-1">
                          {fromOperator ? <Headphones className="w-3.5 h-3.5" /> : <UserRound className="w-3.5 h-3.5" />}
                          <span>{fromOperator ? operatorName : message.displayName || "Müştəri"}</span>
                        </div>
                        <p className="text-sm whitespace-pre-wrap break-words">{message.text}</p>
                        <p className={`text-[10px] mt-1 ${fromOperator ? "text-blue-100" : "text-gray-500"}`}>
                          {formatDateTime(message.createdAt)}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="px-3 py-2 border-t border-gray-200 bg-slate-50">
              <p className="text-xs text-gray-600 mb-2 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Sürətli cavab şablonları
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_TEMPLATES.map((template) => (
                  <button
                    key={template}
                    onClick={() => setReply((prev) => (prev ? `${prev}\n${template}` : template))}
                    className="text-xs px-2 py-1 bg-white border border-gray-300 rounded hover:bg-gray-100 transition-colors"
                  >
                    + Şablon
                  </button>
                ))}
              </div>
            </div>

            <div className="px-3 py-2 border-t border-gray-200 bg-white">
              <label className="text-xs text-gray-600 mb-1 block">Operator qeydi (müştəri görmür)</label>
              <div className="flex items-start gap-2">
                <textarea
                  value={noteDraft}
                  onChange={(event) => setNoteDraft(event.target.value)}
                  rows={2}
                  placeholder="Daxili qeyd yazın..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <button
                  onClick={handleSaveNote}
                  disabled={!activeSessionId || isSavingNote}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs rounded-lg bg-slate-800 text-white disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  Saxla
                </button>
              </div>
            </div>

            <div className="p-3 border-t border-gray-200 bg-slate-50">
              <div className="flex items-center gap-2">
                <input
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      sendReply();
                    }
                  }}
                  placeholder="Müştəriyə cavab yazın..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
                <button
                  onClick={handleRewriteWithAI}
                  disabled={!reply.trim() || isRewriting}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs rounded-lg bg-violet-600 text-white disabled:opacity-50"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  {isRewriting ? "AI..." : "AI redaktə"}
                </button>
                <button
                  onClick={sendReply}
                  disabled={!activeSessionId || !reply.trim()}
                  className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default OperatorConsole;
