import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Send, X, User, Headphones } from "lucide-react";
import { io } from "socket.io-client";

const SESSION_STORAGE_KEY = "azkredo_live_chat_session";
const OPERATOR_AVATAR_URL =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80";

const getSocketUrl = () => {
  const configuredUrl = process.env.REACT_APP_CHAT_SOCKET_URL;
  if (configuredUrl) return configuredUrl;
  if (typeof window === "undefined") return "";
  const renderFallbackUrl = "https://asan-chat.onrender.com";
  // In CRA dev server (3000), Socket.IO backend runs on 8787.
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
    // Ignore warmup errors; socket reconnect flow will continue.
  }
};

const formatTimestamp = (isoDate) => {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString("az-AZ", { hour: "2-digit", minute: "2-digit" });
};

const mergeMessages = (prev, next) => {
  const map = new Map();
  [...prev, ...next].forEach((item) => {
    if (item && item.id) {
      map.set(item.id, item);
    }
  });
  return Array.from(map.values()).sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
};

const buildPrefilledMessage = (detail = {}) => {
  if (detail.prefilledMessage) return detail.prefilledMessage;

  const source = detail.formData || {};
  const amount = Number(source.selectedAmount || source.approvedAmount || 0);
  const months = Number(source.selectedMonths || 12);
  const fullName = `${source.firstName || "Müştəri"} ${source.lastName || ""}`.trim();

  return `Salam, mən ${fullName}. ${amount} AZN / ${months} ay kredit müraciətimlə bağlı operatorla danışmaq istəyirəm.`;
};

const EnhancedChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [operatorOnline, setOperatorOnline] = useState(false);
  const [operatorName, setOperatorName] = useState("Aynur");
  const [chatError, setChatError] = useState("");
  const [operatorRole] = useState("Online operator");
  const [isBlocked, setIsBlocked] = useState(false);
  const [blockedReason, setBlockedReason] = useState("");

  const socketRef = useRef(null);
  const sessionRef = useRef("");
  const queuedAutoSendRef = useRef("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    sessionRef.current = sessionId;
  }, [sessionId]);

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

    const savedSessionId = localStorage.getItem(SESSION_STORAGE_KEY) || "";

    socket.on("connect", () => {
      setIsConnected(true);
      setChatError("");
      socket.emit("client:join", { sessionId: savedSessionId });
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
    });

    socket.on("session:ready", (payload = {}) => {
      const nextSessionId = payload.sessionId || "";
      setSessionId(nextSessionId);
      setOperatorOnline(Boolean(payload.operatorOnline));
      setOperatorName(payload.operatorName || "Aynur");
      setMessages(Array.isArray(payload.messages) ? payload.messages : []);
      setIsBlocked(Boolean(payload.blocked));
      setBlockedReason(payload.blockedReason || "");
      setChatError("");

      if (nextSessionId) {
        localStorage.setItem(SESSION_STORAGE_KEY, nextSessionId);
      }

      if (queuedAutoSendRef.current) {
        socket.emit("chat:message", { text: queuedAutoSendRef.current });
        queuedAutoSendRef.current = "";
      }
    });

    socket.on("chat:message", (payload = {}) => {
      if (!payload.sessionId || payload.sessionId !== sessionRef.current) return;
      setMessages((prev) => mergeMessages(prev, [payload]));
      setChatError("");
    });

    socket.on("operator:status", (payload = {}) => {
      setOperatorOnline(Boolean(payload.online));
    });

    socket.on("session:status", (payload = {}) => {
      setIsBlocked(Boolean(payload.blocked));
      setBlockedReason(payload.blockedReason || "");
    });

    socket.on("chat:error", (payload = {}) => {
      setChatError(payload.message || "Mesaj göndərilmədi.");
    });

    socket.on("connect_error", () => {
      setChatError("Çata qoşulmaq alınmadı. Server oyanır, bir az gözləyin və yenidən cəhd edin.");
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const handler = (event) => {
      const detail = event.detail || {};
      const prefilledMessage = buildPrefilledMessage(detail);

      setIsOpen(true);

      if (!prefilledMessage) return;

      if (detail.autoSend) {
        if (socketRef.current && isConnected && sessionRef.current) {
          socketRef.current.emit("chat:message", { text: prefilledMessage });
        } else {
          queuedAutoSendRef.current = prefilledMessage;
        }
      } else {
        setInputMessage(prefilledMessage);
      }
    };

    window.addEventListener("openAzKredoChat", handler);
    return () => {
      window.removeEventListener("openAzKredoChat", handler);
    };
  }, [isConnected]);

  const canSend = useMemo(
    () => Boolean(isConnected && sessionId && inputMessage.trim() && !isBlocked),
    [isConnected, sessionId, inputMessage, isBlocked]
  );

  const sendMessage = () => {
    if (!canSend) return;
    socketRef.current?.emit("chat:message", { text: inputMessage.trim() });
    setInputMessage("");
  };

  return (
    <>
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, duration: 0.25 }}
          className="fixed z-50 bottom-4 right-4 w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg flex items-center justify-center"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed z-50 bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={OPERATOR_AVATAR_URL}
                  alt={operatorName}
                  className="w-10 h-10 rounded-full object-cover border border-white/30"
                />
                <div>
                  <p className="font-semibold text-sm">{operatorName}</p>
                  <p className="text-[11px] text-blue-100">{operatorRole}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-blue-100 flex items-center gap-2">
                  <span
                    className={`inline-block w-2 h-2 rounded-full ${
                      operatorOnline ? "bg-emerald-300" : "bg-gray-300"
                    }`}
                  />
                  {operatorOnline ? "Operator onlayndır" : "Operator oflayndır, mesaj saxlanılacaq"}
                </p>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/15 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-[360px] overflow-y-auto p-3 bg-slate-50">
              {messages.length === 0 && (
                <div className="h-full flex items-center justify-center text-center text-sm text-gray-600 px-4">
                  <div>
                    <Headphones className="w-5 h-5 mx-auto mb-2 text-blue-500" />
                    <p>Online operatorla çat.</p>
                    <p className="text-xs mt-1">Mesaj yazın, rəsmiləşdirmədə sizə kömək edək.</p>
                  </div>
                </div>
              )}

              {messages.map((message) => {
                const isClient = message.sender === "client";
                return (
                  <div
                    key={message.id}
                    className={`mb-3 flex ${isClient ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-3 py-2 shadow-sm ${
                        isClient
                          ? "bg-blue-600 text-white rounded-br-sm"
                          : "bg-white text-gray-800 border border-gray-200 rounded-bl-sm"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        {isClient ? (
                          <User className="w-3.5 h-3.5 opacity-80" />
                        ) : (
                          <Headphones className="w-3.5 h-3.5 opacity-80" />
                        )}
                        <span className="text-[11px] font-semibold opacity-80">
                          {isClient ? "Siz" : message.displayName || operatorName}
                        </span>
                      </div>
                      <p className="text-sm whitespace-pre-wrap break-words">{message.text}</p>
                      <p className={`text-[10px] mt-1 ${isClient ? "text-blue-100" : "text-gray-500"}`}>
                        {formatTimestamp(message.createdAt)}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {chatError && <p className="px-4 pt-2 text-xs text-red-600">{chatError}</p>}
            {isBlocked && (
              <p className="px-4 pt-2 text-xs text-amber-700">
                Bu çat operator tərəfindən bloklanıb.
                {blockedReason ? ` Səbəb: ${blockedReason}` : ""}
              </p>
            )}

            <div className="p-3 border-t border-gray-200 bg-white">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(event) => setInputMessage(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder={
                    isBlocked
                      ? "Bu çat bloklanıb"
                      : isConnected
                        ? "Mesaj yazın..."
                        : "Bağlantı qurulur..."
                  }
                  disabled={!isConnected || isBlocked}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100"
                />
                <button
                  onClick={sendMessage}
                  disabled={!canSend}
                  className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-2 text-[11px] text-gray-500">
                Sessiya ID-si: <span className="font-mono">{sessionId ? sessionId.slice(0, 8) : "-"}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EnhancedChatWidget;
