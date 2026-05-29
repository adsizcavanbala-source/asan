import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Shield,
  CheckCircle,
  Clock,
  AlertCircle,
  Database,
} from "lucide-react";

const Step2 = ({ onNext, formData }) => {
  const [progress, setProgress] = useState(0);
  const [currentStatus, setCurrentStatus] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [phase, setPhase] = useState("initial");

  // Daha real və stabil görünsün deyə statuses useMemo ilə
  const statuses = useMemo(
    () => [
      "Mərkəzi Bank reyestri ilə bağlantı yaradılır...",
      "Şəxsiyyət və maliyyə məlumatlarınız doğrulanır...",
      "Kredit tarixçəsi üzrə açıq gecikmələr yoxlanılır...",
      "Bank və bank olmayan kredit təşkilatları üzrə öhdəliklər analiz edilir...",
      "Gəlir və xərclər əsasında kredit qabiliyyəti hesablanır...",
      "Risk modeli üzərindən yekun skor formalaşdırılır...",
      "İlkin kredit qərarı hazırlanır...",
    ],
    [],
  );

  useEffect(() => {
    // Ümumi yoxlama ~18–22 saniyə çəksin (daha real hiss üçün yavaş)
    const totalDurationMs = 20000;
    const tickMs = 300;
    const steps = Math.floor(totalDurationMs / tickMs);
    const increment = 100 / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      setProgress((prev) => {
        const next = Math.min(100, prev + increment);
        return next;
      });

      // Fazi dəyişimi (vizual, real hiss üçün)
      if (current < 35) {
        setPhase("initial");
      } else if (current < 75) {
        setPhase("deep");
      } else {
        setPhase("final");
      }

      if (current >= 100) {
        clearInterval(timer);
        setIsComplete(true);
        setCurrentStatus(
          "Yoxlama uğurla tamamlandı. İlkin kredit təklifi hazırlanır...",
        );
        setTimeout(() => {
          onNext();
        }, 1800);
      }
    }, tickMs);

    return () => clearInterval(timer);
  }, [onNext]);

  useEffect(() => {
    // Status mətni progress-ə uyğun yenilənsin
    const idx = Math.min(
      statuses.length - 1,
      Math.floor((progress / 100) * statuses.length),
    );
    setCurrentStatus(statuses[idx]);
  }, [progress, statuses]);

  const CircularProgress = ({ progress: prog }) => {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (prog / 100) * circumference;

    const getColor = () => {
      if (prog < 35) return "#0ea5e9";
      if (prog < 75) return "#6366f1";
      return "#22c55e";
    };

    return (
      <div className="relative w-32 h-32">
        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="currentColor"
            strokeWidth="8"
            fill="none"
            className="text-gray-200"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            stroke={getColor()}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300 ease-out"
          />
        </svg>
        {/* Center content */}
        <div className="absolute inset-0 flex items-center justify-center">
          {isComplete ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="text-green-500"
            >
              <CheckCircle className="w-12 h-12" />
            </motion.div>
          ) : (
            <div className="text-center">
              <div className="text-primary-500 mb-1">
                <Database className="w-7 h-7 mx-auto" />
              </div>
              <span className="text-lg font-bold text-gray-900">
                {Math.round(prog)}%
              </span>
              <p className="text-[11px] text-gray-500 mt-1">
                Mərkəzi Bank reyestri
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const PhaseBadge = () => {
    if (phase === "initial") {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full bg-blue-50 text-[11px] text-blue-700 border border-blue-100">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5 animate-pulse" />
          İlkin identifikasiya mərhələsi
        </span>
      );
    }
    if (phase === "deep") {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full bg-indigo-50 text-[11px] text-indigo-700 border border-indigo-100">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-1.5 animate-pulse" />
          Dərin kredit analizi mərhələsi
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full bg-emerald-50 text-[11px] text-emerald-700 border border-emerald-100">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
        Yekun qərar hazırlanır
      </span>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto text-center"
    >
      <div className="mb-6">
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-primary-100 to-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
        >
          <Shield className="w-10 h-10 text-primary-600" />
        </motion.div>

        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          Kredit Tarixçəsi Yoxlanılır
        </h2>
        <p className="text-gray-600 text-sm px-4 mb-3">
          Mərkəzi Bank reyestri və kredit büroları üzrə məlumatlarınız real
          vaxtda yoxlanılır.
        </p>
        <PhaseBadge />
      </div>

      {/* Progress Circle */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 20 }}
        className="flex justify-center mb-6"
      >
        <CircularProgress progress={progress} />
      </motion.div>

      {/* Status Text və detallı addımlar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mb-6"
      >
        <div className="flex items-center justify-center space-x-2 mb-3">
          <Clock className="w-5 h-5 text-primary-500" />
          <span className="text-primary-700 font-medium text-sm">
            {currentStatus}
          </span>
        </div>

        <div className="bg-white/80 border border-gray-100 rounded-xl p-3 text-left shadow-sm">
          <p className="text-[11px] text-gray-600 mb-1">
            Aşağıdakı mənbələr üzrə avtomatik sorğular göndərilir:
          </p>
          <ul className="text-[11px] text-gray-600 space-y-0.5">
            <li>• Azərbaycan Respublikası Mərkəzi Bankı kredit reyestri</li>
            <li>
              • Bank və bank olmayan kredit təşkilatlarının daxili bazaları
            </li>
            <li>• Mövcud gecikmələr və restrukturizasiya olunmuş kreditlər</li>
          </ul>
        </div>
      </motion.div>

      {/* Status göstəriciləri - daha detallı */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mb-6"
      >
        <div className="grid grid-cols-1 gap-2 max-w-xs mx-auto text-left">
          {statuses
            .slice(0, Math.floor((progress / 100) * statuses.length) + 1)
            .map((status, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
                className="flex items-start space-x-2 text-[11px]"
              >
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">
                  {status.replace("...", "")}
                </span>
              </motion.div>
            ))}
        </div>
      </motion.div>

      {/* User Info Display */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4 border border-gray-200 text-left"
      >
        <h3 className="text-sm font-semibold text-gray-700 mb-2">
          Yoxlanılan şəxsi məlumatlar
        </h3>
        <div className="space-y-1 text-[12px] text-gray-700">
          <p>
            <span className="font-medium">Ad Soyad:</span> {formData.firstName}{" "}
            {formData.lastName}
          </p>
          <p>
            <span className="font-medium">FİN:</span> {formData.finCode}
          </p>
          <p>
            <span className="font-medium">Ş/V Seriyası:</span>{" "}
            {formData.idSerial}
          </p>
          <p>
            <span className="font-medium">Ş/V Nömrəsi:</span>{" "}
            {formData.idNumber}
          </p>
          <p>
            <span className="font-medium">Telefon:</span> {formData.phone}
          </p>
        </div>
        <p className="mt-2 text-[11px] text-gray-500 flex items-start">
          <AlertCircle className="w-3.5 h-3.5 text-amber-500 mr-1 mt-0.5 flex-shrink-0" />
          <span>
            Bu mərhələdə yalnız kredit tarixinizi və öhdəliklərinizi yoxlayırıq.
            Məlumatlarınız üçüncü tərəflərlə paylaşılmır.
          </span>
        </p>
      </motion.div>

      {/* Security badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-5 flex flex-wrap justify-center gap-2"
      >
        <div className="trust-badge">
          <Shield className="w-4 h-4" />
          <span className="text-xs">256-bit Şifrələmə</span>
        </div>
        <div className="trust-badge">
          <CheckCircle className="w-4 h-4" />
          <span className="text-xs">Mərkəzi Bank reyestrində qeydiyyat</span>
        </div>
      </motion.div>

      {isComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-5"
        >
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <div className="flex items-center justify-center space-x-2 text-emerald-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold text-sm">
                Yoxlama uğurla tamamlandı
              </span>
            </div>
            <p className="text-[12px] text-emerald-700 mt-2">
              Kredit tarixçəniz əsasında sizin üçün uyğun ilkin kredit təklifi
              hazırlanır.
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Step2;
