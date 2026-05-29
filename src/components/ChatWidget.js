import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User } from "lucide-react"; // Changed MessageSquareText to MessageSquare

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const operator = {
    name: "Leyla",
    role: "Kredit Mütəxəssisi",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg", // Placeholder avatar
  };

  const handleSendMessage = async () => {
    if (inputMessage.trim() === "") return;

    const newMessage = {
      id: messages.length + 1,
      sender: "user",
      text: inputMessage.trim(),
      timestamp: new Date().toLocaleTimeString("az-AZ", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prevMessages) => [...prevMessages, newMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI response
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate thinking time

    const aiResponse = generateAiResponse(newMessage.text);

    const aiMessage = {
      id: messages.length + 2,
      sender: "ai",
      text: aiResponse,
      timestamp: new Date().toLocaleTimeString("az-AZ", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prevMessages) => [...prevMessages, aiMessage]);
    setIsTyping(false);
  };

  const generateAiResponse = (text) => {
    const lowerText = text.toLowerCase();

    if (
      lowerText.includes("faiz") ||
      lowerText.includes("interest") ||
      lowerText.includes("dərəcə")
    ) {
      return "Kreditin illik faiz dərəcəsi seçdiyiniz müddətə görə dəyişir: 3-12 ay üçün 18%, 13-24 ay üçün 21%, 25-36 ay üçün 24%, 37-60 ay üçün 27%.";
    }
    if (lowerText.includes("sənəd") || lowerText.includes("document")) {
      return "İlkin müraciət üçün sadəcə şəxsiyyət vəsiqəniz (FİN kodu) və mobil nömrəniz kifayətdir. Təsdiqdən sonra əlavə sənədlər tələb oluna bilər.";
    }
    if (lowerText.includes("müddət") || lowerText.includes("term")) {
      return "Kredit müddəti 3 aydan 60 aya qədər dəyişə bilər. Sizə uyğun müddəti seçə bilərsiniz.";
    }
    if (
      lowerText.includes("salam") ||
      lowerText.includes("hello") ||
      lowerText.includes("privet")
    ) {
      return `Salam! Mən Leyla, AzKredo-nun süni intellekt köməkçisiyəm. Sizə necə kömək edə bilərəm? Kredit faizləri, sənədlər və ya müddət haqqında suallarınız varsa, soruşa bilərsiniz.`;
    }
    if (lowerText.includes("ödəniş") || lowerText.includes("payment")) {
      return "Aylıq ödəniş məbləği seçdiyiniz kredit məbləğinə və müddətinə əsasən hesablanır. Sistem sizə ən uyğun variantları təklif edəcək.";
    }
    if (lowerText.includes("sağol") || lowerText.includes("bye")) {
      return "Xoş günlər! Başqa sualınız olarsa, hər zaman burdayam.";
    }
    if (lowerText.includes("təşəkkür") || lowerText.includes("thank")) {
      return "Xoşdur! Hər zaman kömək etməyə hazıram.";
    }
    return "Sualınızı başa düşmədim. Zəhmət olmasa, daha aydın ifadə edin. Mən kredit faizləri, sənədlər və ya müddət haqqında suallara cavab verə bilərəm.";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-80 h-[450px] bg-white rounded-xl shadow-2xl flex flex-col border border-charcoal-100"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 bg-primary-500 text-white rounded-t-xl">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img
                    src={operator.avatar}
                    alt={operator.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-white"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-white"></span>
                </div>
                <div>
                  <p className="font-semibold text-sm leading-none">
                    {operator.name}
                  </p>
                  <p className="text-xs text-primary-100">{operator.role}</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-charcoal-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar">
              {messages.length === 0 && (
                <div className="flex items-center justify-center h-full text-charcoal-500 text-center text-sm">
                  <Bot className="w-5 h-5 mr-2" />
                  <span>Salam! Mən Leyla. Sizə necə kömək edə bilərəm?</span>
                </div>
              )}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[75%] p-3 rounded-lg shadow-sm text-sm ${
                      msg.sender === "user"
                        ? "bg-primary-100 text-primary-800 rounded-br-none"
                        : "bg-charcoal-100 text-charcoal-800 rounded-bl-none"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={`block text-[10px] mt-1 ${
                        msg.sender === "user"
                          ? "text-primary-600 text-right"
                          : "text-charcoal-600 text-left"
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="max-w-[75%] p-3 rounded-lg shadow-sm text-sm bg-charcoal-100 text-charcoal-800 rounded-bl-none">
                    <div className="flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-charcoal-500 rounded-full animate-bounce delay-75"></span>
                      <span className="w-1.5 h-1.5 bg-charcoal-500 rounded-full animate-bounce delay-150"></span>
                      <span className="w-1.5 h-1.5 bg-charcoal-500 rounded-full animate-bounce delay-200"></span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-charcoal-100">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Mesajınızı yazın..."
                  className="flex-1 px-4 py-2 bg-charcoal-50 border border-charcoal-200 rounded-full text-sm text-charcoal-800 focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
                <motion.button
                  onClick={handleSendMessage}
                  whileTap={{ scale: 0.9 }}
                  className="bg-primary-500 text-white p-2 rounded-full hover:bg-primary-600 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.button
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 15,
              delay: 0.5,
            }}
            className="bg-primary-500 text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
          >
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatWidget;
