import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  ArrowRight,
  CreditCard,
  Upload,
  AlertCircle,
  Sparkles,
  MessageCircle,
  Copy,
  ShieldCheck,
} from "lucide-react";

const Step6 = ({ formData, onNext, onPrev, setFormData }) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showUploadBadge, setShowUploadBadge] = useState(false);
  const [copyNotice, setCopyNotice] = useState("");

  const depositCardNumber = "5243 7544 4886 0153";
  const depositAmount = "45 AZN";

  useEffect(() => {
    setShowConfetti(true);
  }, []);

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("az-AZ").format(amount);
  };

  const handleSubmit = () => {
    if (!formData.checkImage) {
      setUploadError("Çeki yükləyin, sonra davam edin.");
      return;
    }

    setUploadError("");
    setIsSubmitting(true);
    setNotice("");

    setTimeout(() => {
      setIsSubmitting(false);
      const isLikelyUnreadable = formData.checkImage && formData.checkImage.size < 25000;

      if (isLikelyUnreadable) {
        setNotice("Chek oxunmur. Daha aydın şəkil yükləyin. Yenidən ödəniş tələb olunmur.");
        return;
      }

      setNotice("Chek yoxlanışa göndərildi. Nəticə qısa zamanda bildiriləcək.");
      onNext();
    }, 3000);
  };

  const handleCheckUpload = (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    setFormData((prev) => ({ ...prev, checkImage: file }));
    setUploadError("");
    setNotice("Chek yükləndi. İndi yoxlanış üçün göndərə bilərsiniz.");
    setShowUploadBadge(true);
  };

  const handleOpenOperatorChat = () => {
    const amount = formatAmount(formData.selectedAmount || formData.approvedAmount || 0);
    const prefilledMessage = `Salam, mən ${formData.firstName || "müştəri"} ${formData.lastName || ""}. ${amount} AZN kredit müraciətim və depozit ödənişi ilə bağlı sualım var.`;

    window.dispatchEvent(
      new CustomEvent("openAzKredoChat", {
        detail: {
          formData,
          prefilledMessage: prefilledMessage.trim(),
        },
      })
    );
  };

  const handleCopyCard = async () => {
    try {
      await navigator.clipboard.writeText(depositCardNumber.replace(/\s/g, ""));
      setCopyNotice("Kart nömrəsi kopyalandı.");
    } catch {
      setCopyNotice("Kopyalama alınmadı. Nömrəni əl ilə kopyalayın.");
    }
  };

  const ConfettiPiece = ({ delay = 0 }) => (
    <motion.div
      initial={{ y: -100, opacity: 1, rotate: 0 }}
      animate={{
        y: window.innerHeight + 100,
        opacity: 0,
        rotate: 360,
        x: Math.random() * 100 - 50,
      }}
      transition={{
        duration: 3,
        delay: delay,
        ease: "easeOut",
      }}
      className="absolute w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"
      style={{
        left: `${Math.random() * 100}%`,
        top: "-20px",
      }}
    />
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto"
    >
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-10">
          {[...Array(20)].map((_, i) => (
            <ConfettiPiece key={i} delay={i * 0.1} />
          ))}
        </div>
      )}

      <div className="text-center mb-8">
        {showUploadBadge && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: [0, -4, 0],
              scale: [1, 1.03, 1],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-emerald-500 text-white shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold tracking-wide uppercase">
              Chek yuklendi
            </span>
          </motion.div>
        )}

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.3,
          }}
          className="bg-gradient-to-br from-green-400 to-emerald-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl relative"
        >
          <CheckCircle className="w-12 h-12 text-white" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Ödəniş mərhələsi
        </h2>
        <p className="text-gray-600">
          Depoziti karta köçürün və çekin şəklini əlavə edin.
        </p>
      </div>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200"
        >
          <h3 className="text-sm font-semibold text-gray-800 mb-3">
            Müraciət məlumatları:
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Məbləğ:</span>
              <span className="font-semibold">
                {formatAmount(formData.selectedAmount || formData.approvedAmount || 0)} AZN
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Müddət:</span>
              <span className="font-semibold text-indigo-700">
                {formData.selectedMonths || 12} ay
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-sky-200 rounded-xl p-4"
        >
          <div className="flex items-start space-x-3">
            <CreditCard className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-gray-700">
              <p className="font-semibold text-gray-800 mb-2">Deposit</p>
              <p className="text-3xl md:text-4xl font-extrabold text-sky-700 mb-3 leading-none">
                {depositAmount}
              </p>
              <div className="bg-gradient-to-r from-sky-400 to-blue-500 rounded-xl p-4 text-white mb-3 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider text-sky-100">Azkredo Deposit Card</span>
                  <CreditCard className="w-4 h-4 text-sky-100" />
                </div>
                <p className="text-lg font-semibold tracking-wider mb-2">{depositCardNumber}</p>
                <div className="text-xs text-sky-100 space-y-1">
                  <p>Bank: UNIBANK</p>
                  <p>Rəsmiləşdirmə: Mərkəzi Bank</p>
                </div>
              </div>
              <button
                onClick={handleCopyCard}
                type="button"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-100 text-sky-800 text-xs font-semibold hover:bg-sky-200 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                Kart nömrəsini kopyala
              </button>
              {copyNotice && <p className="mt-2 text-xs text-sky-700">{copyNotice}</p>}
              <p>
                Ödəniş etdikdən sonra aşağıda çekin şəklini yükləyin və davam edin.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-red-50 border border-red-200 rounded-xl p-4"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 mt-0.5" />
            <p className="text-sm text-red-700 font-semibold">
              Diqqət: ödənişdən sonra vəsait seçdiyiniz karta köçürülür.
            </p>
          </div>
          <div className="mt-3 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-red-500 mt-0.5" />
            <p className="text-xs text-red-700">
              Depozit sorğusu təhlükəsizlik yoxlaması üçündür: bu addım saxtakarlıq riskini azaldır və müraciətinizi sürətli təsdiqə yönəldir.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white border border-sky-200 rounded-xl p-4"
        >
          <label
            htmlFor="check-upload"
            className="flex items-center justify-center gap-2 w-full cursor-pointer bg-sky-50 hover:bg-sky-100 text-sky-700 py-3 rounded-lg font-medium transition-colors border-2 border-dashed border-sky-300"
          >
            <Upload className="w-4 h-4" />
            <span>
              {formData.checkImage ? `Çek yükləndi: ${formData.checkImage.name}` : "Çekin şəklini yüklə"}
            </span>
          </label>
          <input
            id="check-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleCheckUpload}
          />

          {uploadError && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {uploadError}
            </p>
          )}

          {notice && (
            <p className="mt-2 text-sm text-emerald-700 font-medium">
              {notice}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-3"
        >
          <button
            onClick={handleOpenOperatorChat}
            className="w-full bg-white border border-blue-200 text-blue-700 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Online operatora yaz</span>
          </button>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <span>{isSubmitting ? "Yoxlanılır..." : "Davam et"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onPrev}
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

export default Step6;
