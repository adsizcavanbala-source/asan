import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  TrendingUp,
  Award,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const APPROVED_OFFER = { amount: 15000, payment: 500 };

const Step3 = ({ onNext, formData, setFormData }) => {
  const [approvedAmount, setApprovedAmount] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  // Hamı üçün standart təsdiq məbləği
  useEffect(() => {
    setTimeout(() => {
      setApprovedAmount(APPROVED_OFFER.amount);
      setIsRevealed(true);
      // Təsdiqlənmiş məbləği form datada saxla
      setFormData((prev) => ({
        ...prev,
        approvedAmount: APPROVED_OFFER.amount,
        maxAmount: APPROVED_OFFER.amount,
        monthlyPayment: APPROVED_OFFER.payment,
      }));
    }, 1200);
  }, [setFormData]);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("az-AZ", {
      style: "currency",
      currency: "AZN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
      .format(amount)
      .replace("AZN", "₼");
  };

  const AmountCounter = ({ targetAmount }) => {
    const [currentAmount, setCurrentAmount] = useState(0);

    useEffect(() => {
      if (!isRevealed) return;

      const duration = 2000; // 2 seconds
      const steps = 50;
      const increment = targetAmount / steps;
      let step = 0;

      const timer = setInterval(() => {
        step += 1;
        setCurrentAmount(Math.floor(increment * step));

        if (step >= steps) {
          setCurrentAmount(targetAmount);
          clearInterval(timer);
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, [isRevealed, targetAmount]);

    return (
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: isRevealed ? 1 : 0.8 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="text-center"
      >
        <div className="relative">
          <motion.div
            animate={{
              boxShadow: isRevealed
                ? "0 0 50px rgba(34, 197, 94, 0.3)"
                : "none",
            }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-8 mx-4"
          >
            {/* Sparkle effects */}
            {isRevealed && (
              <>
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity },
                  }}
                  className="absolute -top-2 -right-2 text-yellow-300"
                >
                  <Sparkles className="w-6 h-6" />
                </motion.div>
                <motion.div
                  animate={{
                    rotate: -360,
                    scale: [1, 1.3, 1],
                  }}
                  transition={{
                    rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                    scale: { duration: 3, repeat: Infinity },
                  }}
                  className="absolute -bottom-2 -left-2 text-yellow-300"
                >
                  <Sparkles className="w-5 h-5" />
                </motion.div>
              </>
            )}

            <div className="text-6xl font-bold mb-2 font-mono tracking-tight">
              {formatAmount(currentAmount)}
            </div>
            <div className="text-green-100 text-sm font-medium">
              Təsdiqlənmiş məbləğ
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto text-center"
    >
      <div className="mb-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.2,
          }}
          className="bg-gradient-to-br from-green-100 to-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
        >
          <Award className="w-10 h-10 text-green-600" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-2xl font-bold text-gray-900 mb-2"
        >
          Təbrik edirik! 🎉
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-gray-600 px-4"
        >
          Sizin üçün aşağıdakı məbləğ təsdiqləndi
        </motion.p>
      </div>

      {/* Amount Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: "spring", stiffness: 150 }}
        className="mb-8"
      >
        <AmountCounter targetAmount={approvedAmount} />
      </motion.div>

      {/* Benefits Grid */}
      {isRevealed && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="grid grid-cols-2 gap-4 mb-8 px-4"
        >
          <div className="bg-white rounded-xl p-4 border border-blue-100 shadow-sm">
            <TrendingUp className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <p className="text-xs font-semibold text-gray-700">Aşağı faiz</p>
            <p className="text-xs text-gray-500">12-36% illik</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-green-100 shadow-sm">
            <DollarSign className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <p className="text-xs font-semibold text-gray-700">
              Sürətli ödəniş
            </p>
            <p className="text-xs text-gray-500">3-60 ay</p>
          </div>
        </motion.div>
      )}

      {/* Credit Score Info */}
      {isRevealed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-4 border border-gray-200 mb-8 mx-4"
        >
          <h3 className="text-sm font-semibold text-gray-700 mb-2">
            Sizin kredit reytinqiniz:
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-green-600">Əla</span>
              <p className="text-xs text-gray-500">750+ ball</p>
            </div>
            <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                transition={{ delay: 2.2, duration: 1 }}
                className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Personal Message */}
      {isRevealed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="bg-white rounded-xl p-4 border border-gray-200 mb-8 mx-4"
        >
          <p className="text-sm text-gray-700">
            <span className="font-semibold">{formData.firstName}</span>, sizin
            maliyyə tarixçəniz əsasında bu məbləğ sizin üçün uyğundur. Aylıq ödəniş 
            <span className="font-bold text-green-600">{APPROVED_OFFER.payment} manat</span>.
            İndi kredit şərtlərini seçə bilərsiniz.
          </p>
        </motion.div>
      )}

      {/* Next Button */}
      {isRevealed && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3 }}
        >
          <button
            onClick={onNext}
            className="btn-success w-full flex items-center justify-center space-x-2"
          >
            <span>Kredit parametrlərini seç</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-xs text-gray-500 mt-3 px-4">
            Məbləğ və müddət dəyişdirmək mümkündür
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Step3;
