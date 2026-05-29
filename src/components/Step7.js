import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Sparkles, Headphones } from "lucide-react";

const Step7 = ({ formData, onPrev }) => {
  const [actionNotice, setActionNotice] = useState("");
  const amount = Number(formData.selectedAmount || formData.approvedAmount || 0);
  const months = Number(formData.selectedMonths || 12);
  const monthlyPayment = Number(formData.monthlyPayment || 0);
  const fullName =
    `${formData.firstName || "Alina"} ${formData.lastName || "Alekseyevna"}`.trim();

  const formatAmount = (value) => {
    try {
      return new Intl.NumberFormat("az-AZ", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }).format(value);
    } catch {
      return value;
    }
  };
  const monthlyPaymentText =
    monthlyPayment > 0 ? `${formatAmount(monthlyPayment)} AZN` : "Hesablanan plana uyğun";

  const preparedMessage = [
    "Salam!",
    `Mənim adım ${fullName}.`,
    "Kredit rəsmiləşdirmək istəyirəm.",
    `Məbləğ: ${formatAmount(amount)} AZN`,
    `Müddət: ${months} ay`,
    `Aylıq ödəniş: ${monthlyPaymentText}`,
    "Zəhmət olmasa rəsmiləşdirmə üçün online operatoru qoşun.",
  ].join("\n");

  const handleOpenOperatorChat = () => {
    window.dispatchEvent(
      new CustomEvent("openAzKredoChat", {
        detail: {
          formData,
          prefilledMessage: preparedMessage,
          autoSend: true,
        },
      })
    );
    setActionNotice("Çat açıldı. Online operator tezliklə cavab verəcək.");
  };

  const handleBack = () => {
    onPrev();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="text-center mb-8">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 -translate-x-1/2 mt-3 w-32 h-32 rounded-full bg-emerald-300/40 blur-2xl pointer-events-none"
        />
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0, y: [0, -6, 0] }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.3,
            y: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl relative"
        >
          <MessageCircle className="w-11 h-11 text-white" />
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-2 -right-2"
          >
            <Sparkles className="w-6 h-6 text-yellow-200" />
          </motion.div>
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Rəsmiləşdirmə üçün çata keçin
        </h2>
        <p className="text-gray-600">
          Düyməyə basın və online operatorumuzla çatı açın.
        </p>
      </div>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white border border-emerald-100 rounded-2xl p-5 shadow-sm"
        >
          <div className="text-sm text-gray-700 space-y-3">
            <p className="font-semibold text-gray-900">Operatora göndəriləcək mesaj:</p>
            <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-3 text-emerald-900 leading-relaxed whitespace-pre-line">
              {preparedMessage}
            </div>
            <div className="flex items-start gap-2 text-xs text-gray-500 bg-slate-50 rounded-lg p-2 border border-slate-200">
              <Headphones className="w-4 h-4 mt-0.5 text-blue-600" />
              <p>
                Operatorumuz sizə çatda rəsmiləşdirməni tamamlamağa kömək edəcək.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="space-y-3"
        >
          <button
            onClick={handleOpenOperatorChat}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Online operatora keç</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {actionNotice && (
            <p className="text-center text-xs text-emerald-700 font-medium">
              {actionNotice}
            </p>
          )}

          <button
            onClick={handleBack}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <span>Geri qayıt</span>
            <ArrowRight className="w-4 h-4 rotate-180" />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Step7;
