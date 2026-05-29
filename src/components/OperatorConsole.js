import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { io } from "socket.io-client";
import { Headphones, KeyRound, Send, UserRound, Wifi, WifiOff } from "lucide-react";

const OPERATOR_PIN_STORAGE = "azkredo_operator_pin";
const normalizePin = (value) => (value || "").replace(/\D/g, "").slice(0, 8);

const getSocketUrl = () => {
  const configuredUrl = process.env.REACT_APP_CHAT_SOCKET_URL;
  if (configuredUrl) return configuredUrl;
  if (typeof window === "undefined") return "";
  // In CRA dev server (3000), Socket.IO backend runs on 8787.
  if (window.location.port === "3000") {
    return `${window.location.protocol}//${window.location.hostname}:8787`;
  }
  return window.location.origin;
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
    const socket = io(getSocketUrl(), {
      transports: ["websocket", "polling"],
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      setIsConnected(true);

      const savedPin = normalizePin(localStorage.getItem(OPERATOR_PIN_STORAGE) || "");
      if (savedPin) {
        socket.emit("operator:auth", { pin: savedPin });
      }
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
    });

    socket.on("connect_error", () => {
      setAuthError("Çata qoşulmaq alınmadı. İnterneti yoxlayıb səhifəni yeniləyin.");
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
            <div className="inline-flex w-14 h-14 rounded-full bg-blue-100 items-center justify-center mb-3">
              <Headphones className="w-7 h-7 text-blue-700" />
            </div>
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
    <div className="w-full max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900">{operatorName} - Operator Paneli</h2>
            <p className="text-xs text-gray-500">Müştəri sizin real adınızı görmür.</p>
          </div>
          <div className="text-xs text-gray-600 flex items-center gap-1">
            {isConnected ? <Wifi className="w-4 h-4 text-emerald-600" /> : <WifiOff className="w-4 h-4 text-red-600" />}
            {isConnected ? "Onlayn" : "Oflayn"}
          </div>
        </div>

        <div className="grid md:grid-cols-[300px_1fr] min-h-[560px]">
          <aside className="border-r border-gray-200 bg-slate-50">
            <div className="p-3 font-semibold text-sm text-gray-700">Sessiyalar ({sessions.length})</div>
            <div className="max-h-[520px] overflow-y-auto">
              {sessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => openSession(session.id)}
                  className={`w-full text-left px-3 py-3 border-b border-gray-100 hover:bg-white transition-colors ${
                    activeSessionId === session.id ? "bg-white" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm text-gray-900">{session.clientLabel || "Müştəri"}</p>
                    {session.unreadForOperator > 0 && (
                      <span className="text-[11px] bg-red-500 text-white rounded-full px-2 py-0.5">
                        {session.unreadForOperator}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {session.lastMessage?.text || "Mesaj yoxdur"}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-1">{formatDateTime(session.lastActivity)}</p>
                </button>
              ))}
            </div>
          </aside>

          <section className="flex flex-col">
            <div className="px-4 py-3 border-b border-gray-200 text-sm text-gray-700">
              {activeSession ? (
                <>Aktiv müştəri: <span className="font-semibold">{activeSession.clientLabel || "Müştəri"}</span></>
              ) : (
                "Sessiya seçin"
              )}
            </div>

            <div className="flex-1 p-4 overflow-y-auto bg-white">
              {activeMessages.length === 0 ? (
                <p className="text-sm text-gray-500">Mesajlar burada görünəcək.</p>
              ) : (
                activeMessages.map((message) => {
                  const fromOperator = message.sender === "operator";
                  return (
                    <div key={message.id} className={`mb-3 flex ${fromOperator ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[82%] rounded-2xl px-3 py-2 ${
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

            <div className="p-3 border-t border-gray-200 bg-slate-50">
              <div className="flex items-center gap-2">
                <input
                  value={reply}
                  onChange={(event) => setReply(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      sendReply();
                    }
                  }}
                  placeholder="Müştəriyə cavab yazın..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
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
