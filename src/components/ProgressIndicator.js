import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const ProgressIndicator = ({ currentStep, totalSteps = 7 }) => {
  const steps = [
    { id: 1, title: "Məlumatlar", shortTitle: "Məlumat" },
    { id: 2, title: "Yoxlama", shortTitle: "Yoxlama" },
    { id: 3, title: "Təklif", shortTitle: "Təklif" },
    { id: 4, title: "Parametrlər", shortTitle: "Şərtlər" },
    { id: 5, title: "Razılaşma", shortTitle: "İmza" },
    { id: 6, title: "Kart", shortTitle: "Kart" },
    { id: 7, title: "Ödəniş", shortTitle: "Son" },
  ];

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      {/* Progress Bar */}
      <div className="relative mb-6">
        <div className="flex justify-between items-center">
          {steps.map((step, index) => (
            <div key={step.id} className="relative flex flex-col items-center">
              {/* Step Circle */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{
                  scale: currentStep >= step.id ? 1.1 : 1,
                  backgroundColor:
                    currentStep > step.id
                      ? "#22c55e"
                      : currentStep === step.id
                        ? "#0ea5e9"
                        : "#e5e7eb",
                }}
                transition={{ duration: 0.3 }}
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 z-10 relative
                  ${
                    currentStep > step.id
                      ? "bg-green-500 text-white border-green-500 shadow-lg"
                      : currentStep === step.id
                        ? "bg-primary-500 text-white border-primary-500 shadow-lg"
                        : "bg-gray-200 text-gray-500 border-gray-300"
                  }
                `}
              >
                {currentStep > step.id ? (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, type: "spring" }}
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                ) : (
                  step.id
                )}
              </motion.div>

              {/* Step Label - Hidden on mobile, shown on larger screens */}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`
                  hidden sm:block absolute top-10 text-xs font-medium text-center whitespace-nowrap
                  ${currentStep >= step.id ? "text-gray-700" : "text-gray-400"}
                `}
              >
                {step.title}
              </motion.span>

              {/* Mobile Step Label - Only current step */}
              {currentStep === step.id && (
                <motion.span
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="sm:hidden absolute top-10 text-xs font-medium text-center text-primary-600"
                >
                  {step.shortTitle}
                </motion.span>
              )}

              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="absolute top-4 left-4 w-full h-0.5 -z-10">
                  <div className="h-full bg-gray-200 rounded-full" />
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{
                      width: currentStep > step.id ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="absolute top-0 left-0 h-full bg-green-400 rounded-full"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Progress Percentage */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="bg-gradient-to-r from-primary-500 to-green-500 h-2 rounded-full relative overflow-hidden"
        >
          {/* Animated shine effect */}
          <motion.div
            animate={{
              x: ["-100%", "200%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
              ease: "linear",
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
        </motion.div>
      </div>

      {/* Step Counter */}
      <div className="text-center">
        <span className="text-sm text-gray-600">
          Addım{" "}
          <span className="font-semibold text-primary-600">{currentStep}</span>{" "}
          / {totalSteps}
        </span>
        <div className="text-xs text-gray-500 mt-1">
          {Math.round((currentStep / totalSteps) * 100)}% tamamlandı
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;
