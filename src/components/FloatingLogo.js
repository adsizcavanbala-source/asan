import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Users, ShieldCheck } from "lucide-react";
import azKredoLogo from "../assets/azkredo-logo.png";

const FloatingLogo = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
      animate={{ 
        opacity: 1,
        scale: 1,
        rotate: 0 
      }}
      transition={{ 
        duration: 0.8, 
        type: "spring", 
        stiffness: 200,
        damping: 15 
      }}
      className="fixed top-4 left-4 z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 max-w-xs"
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 20px 25px rgba(0,0,0,0.15)"
      }}
    >
      {/* Logo Content */}
      <div className="flex items-center space-x-3">
        <img
          src={azKredoLogo}
          alt="AzKredo logo"
          className="w-10 h-10 rounded-xl object-cover border border-emerald-100 shadow-lg"
        />
        
        {/* Text */}
        <div className="flex flex-col">
          <span className="text-lg font-bold text-gray-900 leading-tight">
            AzKredo
          </span>
          <span className="text-xs text-gray-500 font-medium">
            Kredit Təşkilatı
          </span>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-3 space-y-2">
        <div className="flex items-center space-x-2">
          <Users className="w-4 h-4 text-green-600" />
          <span className="text-xs text-gray-600">50,000+ müştəri</span>
        </div>
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-blue-600" />
          <span className="text-xs text-gray-600">98% müştəri məmnuniyyəti</span>
        </div>
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-purple-600" />
          <span className="text-xs text-gray-600">Mərkəzi Bank lisenziyalı</span>
        </div>
      </div>

      {/* Close Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute -top-2 -right-2 w-6 h-6 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-200"
      >
        <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-primary-600/10 rounded-2xl -z-10" />
    </motion.div>
  );
};

export default FloatingLogo;
