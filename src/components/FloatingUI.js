import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  ArrowUp,
  Star,
  Zap,
  Shield,
  Users,
  Menu,
  X,
} from "lucide-react";

const FloatingUI = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickActions = [
    {
      icon: Star,
      label: "Reytinq",
      color: "text-yellow-500",
      action: () => alert("Reytinq səhifəsi tezliklə əlçatan olacaq!"),
    },
    {
      icon: Zap,
      label: "Sürətli kredit",
      color: "text-blue-500",
      action: () => {
        const element = document.getElementById('apply');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      },
    },
    {
      icon: Shield,
      label: "Təhlükəsizlik",
      color: "text-green-500",
      action: () => alert("Təhlükəsizlik məlumatları tezliklə əlçatan olacaq!"),
    },
    {
      icon: Users,
      label: "Komanda",
      color: "text-purple-500",
      action: () => alert("Komanda səhifəsi tezliklə əlçatan olacaq!"),
    },
  ];

  return (
    <>
      {/* Floating Action Buttons */}
      <div className="fixed bottom-4 right-4 z-40 space-y-2">
        {/* Scroll to Top Button */}
        <AnimatePresence>
          {isVisible && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.3 }}
              onClick={scrollToTop}
              className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center justify-center"
              title="Yuxarı qayıt"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Quick Actions Menu */}
        <div className="relative">
          {/* Menu Toggle Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center justify-center relative"
            title="Sürətli hərəkətlər"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
            
            {/* Pulse Animation */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full bg-white/20"
            />
          </motion.button>

          {/* Expanded Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 min-w-48"
              >
                <div className="space-y-1">
                  {quickActions.map((action, index) => (
                    <motion.button
                      key={action.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      onClick={() => {
                        action.action();
                        setIsMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-50 transition-colors duration-200 text-left"
                    >
                      <action.icon className={`w-5 h-5 ${action.color}`} />
                      <span className="text-sm font-medium text-gray-700">
                        {action.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="fixed top-20 left-4 z-30"
      >
        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2">
          <Shield className="w-4 h-4" />
          <span className="text-sm font-medium">100% Təhlükəsiz</span>
        </div>
      </motion.div>

      {/* Live Chat Widget */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.8 }}
        className="fixed bottom-4 right-4 z-30"
      >
        <motion.button
          onClick={() => alert("Canlı söhbət tezliklə əlçatan olacaq!")}
          className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 flex items-center justify-center relative"
        >
          <MessageCircle className="w-6 h-6" />
          
          {/* Notification Dot */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [1, 0.7, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"
          />
        </motion.button>
      </motion.div>

    </>
  );
};

export default FloatingUI;
