import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, CreditCard, ArrowRight, Phone } from "lucide-react";

const Step1 = ({ onNext, formData, setFormData }) => {
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName || formData.firstName.length < 2) {
      newErrors.firstName = "Ad ən azı 2 hərf olmalıdır";
    } else if (!/^[a-zA-ZəüöğıçşƏÜÖĞIÇŞ]+$/.test(formData.firstName)) {
      newErrors.firstName = "Ad yalnız hərflərdən ibarət olmalıdır";
    }

    if (!formData.lastName || formData.lastName.length < 2) {
      newErrors.lastName = "Soyad ən azı 2 hərf olmalıdır";
    } else if (!/^[a-zA-ZəüöğıçşƏÜÖĞIÇŞ]+$/.test(formData.lastName)) {
      newErrors.lastName = "Soyad yalnız hərflərdən ibarət olmalıdır";
    }

    if (!formData.finCode || formData.finCode.length !== 7) {
      newErrors.finCode = "FİN kodu 7 simvol olmalıdır";
    }

    if (!formData.idSerial || formData.idSerial.length < 2 || formData.idSerial.length > 3) {
      newErrors.idSerial = "Seriya 2 və ya 3 hərf olmalıdır (məs: AA və ya AAA)";
    } else if (!/^[A-Za-z]+$/.test(formData.idSerial)) {
      newErrors.idSerial = "Seriya yalnız hərflərdən ibarət olmalıdır";
    }

    if (!formData.idNumber || formData.idNumber.length !== 7) {
      newErrors.idNumber = "Nömrə 7 rəqəmdən ibarət olmalıdır";
    } else if (!/^\d{7}$/.test(formData.idNumber)) {
      newErrors.idNumber = "Nömrə yalnız rəqəmlərdən ibarət olmalıdır";
    }

    const cleanedPhone = (formData.phone || "").replace(/\D/g, "");
    const phoneRegex = /^994(50|51|55|70|77|99)\d{7}$/;
    if (!phoneRegex.test(cleanedPhone)) {
      newErrors.phone = "Telefon nömrəsini düzgün daxil edin (məs: +994 50 123 45 67)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onNext();
    }
  };

  const formatPhone = (value) => {
    const digitsOnly = value.replace(/\D/g, "");
    let localNumber = digitsOnly;

    if (localNumber.startsWith("994")) {
      localNumber = localNumber.slice(3);
    } else if (localNumber.startsWith("0")) {
      localNumber = localNumber.slice(1);
    }

    localNumber = localNumber.slice(0, 9);

    const part1 = localNumber.slice(0, 2);
    const part2 = localNumber.slice(2, 5);
    const part3 = localNumber.slice(5, 7);
    const part4 = localNumber.slice(7, 9);

    return `+994 ${part1}${part2 ? ` ${part2}` : ""}${part3 ? ` ${part3}` : ""}${part4 ? ` ${part4}` : ""}`.trim();
  };

  const formatFIN = (value) => {
    return value
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 7)
      .toUpperCase();
  };

  const formatFirstName = (value) => {
    return value.replace(/[^a-zA-ZəüöğıçşƏÜÖĞIÇŞ]/g, "");
  };

  const formatLastName = (value) => {
    return value.replace(/[^a-zA-ZəüöğıçşƏÜÖĞIÇŞ]/g, "");
  };

  const formatIDSerial = (value) => {
    return value
      .replace(/[^A-Za-z]/g, "")
      .slice(0, 3)
      .toUpperCase();
  };

  const formatIDNumber = (value) => {
    return value.replace(/\D/g, "").slice(0, 7);
  };

  const fieldDelay = (index) => 0.05 + index * 0.06;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="text-center mb-6">
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <User className="w-8 h-8 text-primary-600" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Məlumatlarınızı daxil edin
        </h2>
        <p className="text-gray-600 text-sm">
          Kredit müraciətinizi başlamaq üçün aşağıdakı məlumatları doldurun
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Ad */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fieldDelay(0), duration: 0.3 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Adınız *
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.firstName || ""}
              onChange={(e) => handleInputChange("firstName", formatFirstName(e.target.value))}
              className={`input-field ${
                errors.firstName
                  ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                  : ""
              }`}
              placeholder="Adınızı daxil edin"
            />
            <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {errors.firstName && (
            <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
          )}
        </motion.div>

        {/* Soyad */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fieldDelay(1), duration: 0.3 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Soyadınız *
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.lastName || ""}
              onChange={(e) => handleInputChange("lastName", formatLastName(e.target.value))}
              className={`input-field ${
                errors.lastName
                  ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                  : ""
              }`}
              placeholder="Soyadınızı daxil edin"
            />
            <User className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {errors.lastName && (
            <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
          )}
        </motion.div>

        {/* FİN kodu */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fieldDelay(2), duration: 0.3 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            FİN kodu *
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.finCode || ""}
              onChange={(e) =>
                handleInputChange("finCode", formatFIN(e.target.value))
              }
              className={`input-field ${
                errors.finCode
                  ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                  : ""
              }`}
              placeholder="Məsələn: 5XG7LR2"
              maxLength={7}
            />
            <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {errors.finCode && (
            <p className="text-red-500 text-xs mt-1">{errors.finCode}</p>
          )}
        </motion.div>

        {/* Şəxsiyyət vəsiqəsinin seriyası */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fieldDelay(3), duration: 0.3 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Ş/V seriyası *
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.idSerial || ""}
              onChange={(e) =>
                handleInputChange("idSerial", formatIDSerial(e.target.value))
              }
              className={`input-field ${
                errors.idSerial
                  ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                  : ""
              }`}
              placeholder="Məsələn: AA və ya AAA"
              maxLength={3}
            />
            <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {errors.idSerial && (
            <p className="text-red-500 text-xs mt-1">{errors.idSerial}</p>
          )}
        </motion.div>

        {/* Şəxsiyyət vəsiqəsinin nömrəsi */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fieldDelay(4), duration: 0.3 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Ş/V nömrəsi *
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.idNumber || ""}
              onChange={(e) =>
                handleInputChange("idNumber", formatIDNumber(e.target.value))
              }
              className={`input-field ${
                errors.idNumber
                  ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                  : ""
              }`}
              placeholder="Məsələn: 1234567"
              maxLength={7}
            />
            <CreditCard className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {errors.idNumber && (
            <p className="text-red-500 text-xs mt-1">{errors.idNumber}</p>
          )}
        </motion.div>

        {/* Telefon nömrəsi */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fieldDelay(5), duration: 0.3 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Telefon nömrəsi *
          </label>
          <div className="relative">
            <input
              type="tel"
              value={formData.phone || "+994 "}
              onChange={(e) =>
                handleInputChange("phone", formatPhone(e.target.value))
              }
              className={`input-field ${
                errors.phone
                  ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                  : ""
              }`}
              placeholder="+994 50 123 45 67"
            />
            <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
          )}
        </motion.div>

        {/* Submit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: fieldDelay(6), duration: 0.3 }}
          className="pt-2"
        >
          <button
            type="submit"
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <span>Növbəti addım</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </form>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.3 }}
        className="mt-5 text-center"
      >
        <p className="text-xs text-gray-500">
          Məlumatlarınız 256-bit SSL şifrələmə ilə qorunur və üçüncü tərəflərlə
          paylaşılmır
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Step1;
