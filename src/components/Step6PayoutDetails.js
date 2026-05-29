import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Landmark, CreditCard, ArrowRight, AlertCircle } from "lucide-react";

const BANK_OPTIONS = [
  "Kapital Bank",
  "ABB",
  "PASHA Bank",
  "Bank Respublika",
  "Unibank",
  "Yelo Bank",
  "Bank of Baku",
  "AccessBank",
  "Rabitabank",
  "Digər bank",
];

const Step6PayoutDetails = ({ onNext, onPrev, formData, setFormData }) => {
  const [bank, setBank] = useState(formData.payoutBank || "");
  const [last8, setLast8] = useState(formData.payoutCardLast8 || "");
  const [errors, setErrors] = useState({});

  const maskedPreview = useMemo(() => {
    if (!last8) return "**** **** **** ****";
    return `**** **** **** ${last8}`;
  }, [last8]);

  const handleCardChange = (event) => {
    const onlyDigits = (event.target.value || "").replace(/\D/g, "").slice(0, 8);
    setLast8(onlyDigits);
    if (errors.last8) {
      setErrors((prev) => ({ ...prev, last8: "" }));
    }
  };

  const handleSubmit = () => {
    const nextErrors = {};

    if (!bank) {
      nextErrors.bank = "Bank seçin.";
    }
    if (last8.length !== 8) {
      nextErrors.last8 = "Kartın son 8 rəqəmini daxil edin.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setFormData((prev) => ({
      ...prev,
      payoutBank: bank,
      payoutCardLast8: last8,
      cardNumber: last8,
    }));
    onNext();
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
          initial={{ scale: 0.85, rotate: -6 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-gradient-to-br from-amber-100 to-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
        >
          <Landmark className="w-9 h-9 text-orange-600" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Kart məlumatları</h2>
        <p className="text-sm text-red-600 font-semibold">
          Kartı daxil edin: kredit məbləği bu karta köçürüləcək.
        </p>
      </div>

      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-amber-200 p-4 shadow-sm"
        >
          <label className="block text-sm font-semibold text-gray-700 mb-2">Bank seçin *</label>
          <select
            value={bank}
            onChange={(e) => {
              setBank(e.target.value);
              if (errors.bank) setErrors((prev) => ({ ...prev, bank: "" }));
            }}
            className={`w-full px-4 py-3 border rounded-lg bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-200 ${
              errors.bank ? "border-red-400" : "border-gray-300"
            }`}
          >
            <option value="">Bank seçin</option>
            {BANK_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.bank && (
            <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.bank}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl border border-amber-200 p-4 shadow-sm"
        >
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Kartın son 8 rəqəmi *
          </label>
          <div className="relative">
            <CreditCard className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={last8}
              onChange={handleCardChange}
              placeholder="Məs: 12345678"
              className={`w-full pl-10 pr-4 py-3 border rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-200 ${
                errors.last8 ? "border-red-400" : "border-gray-300"
              }`}
            />
          </div>
          <p className="mt-2 text-xs text-gray-500">Yalnız son 8 rəqəmi yazın.</p>
          {errors.last8 && (
            <p className="mt-2 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.last8}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl bg-slate-50 border border-slate-200 p-4"
        >
          <p className="text-xs text-slate-600 mb-1">Köçürmə üçün qeyd edilən kart</p>
          <p className="text-lg font-bold text-slate-800 tracking-widest">{maskedPreview}</p>
        </motion.div>

        <div className="space-y-3">
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <span>Davam et</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onPrev}
            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span>Geri qayıt</span>
            <ArrowRight className="w-4 h-4 rotate-180" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Step6PayoutDetails;
