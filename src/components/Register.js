import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, User, Mail, Lock, CheckCircle, AlertCircle } from "lucide-react";

const Register = ({ onBack, onRegisterSuccess }) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    finCode: "",
    idSerial: "",
    idNumber: "",
    agreeTerms: false,
    agreePrivacy: false,
  });

  const validateForm = () => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.firstName.trim()) {
        newErrors.firstName = "Ad daxil edilməyib";
      }
      if (!formData.lastName.trim()) {
        newErrors.lastName = "Soyad daxil edilməyib";
      }
      if (!formData.email.trim()) {
        newErrors.email = "Email daxil edilməyib";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Düzgün email daxil edin";
      }
      if (!formData.password) {
        newErrors.password = "Şifrə daxil edilməyib";
      } else if (formData.password.length < 8) {
        newErrors.password = "Şifrə ən azı 8 simvol olmalıdır";
      }
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Şifrə təsdiqi daxil edilməyib";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Şifrələr uyğun gəlmir";
      }
    }

    if (step === 2) {
      if (!formData.finCode.trim()) {
        newErrors.finCode = "FİN kodu daxil edilməyib";
      } else if (formData.finCode.length !== 7) {
        newErrors.finCode = "FİN kodu 7 rəqəm olmalıdır";
      }
      if (!formData.idSerial.trim()) {
        newErrors.idSerial = "Ş/V seriyası daxil edilməyib";
      }
      if (!formData.idNumber.trim()) {
        newErrors.idNumber = "Ş/V nömrəsi daxil edilməyib";
      } else if (formData.idNumber.length !== 7) {
        newErrors.idNumber = "Ş/V nömrəsi 7 rəqəm olmalıdır";
      }
      if (!formData.agreeTerms) {
        newErrors.agreeTerms = "İstifadə şərtləri ilə razı olmalısınız";
      }
      if (!formData.agreePrivacy) {
        newErrors.agreePrivacy = "Məxfiyyət siyasəti ilə razı olmalısınız";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Store user data in localStorage
      const userData = {
        ...formData,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        isEmailVerified: false,
        hasActiveCredit: false,
      };

      // Get existing users
      const existingUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
      existingUsers.push(userData);
      localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));

      setIsLoading(false);
      onRegisterSuccess(userData);
    }, 2000);
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ad *</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
                errors.firstName ? "border-red-500 focus:ring-red-100" : "border-gray-200"
              }`}
              placeholder="Adınız"
            />
            {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Soyad *</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
                errors.lastName ? "border-red-500 focus:ring-red-100" : "border-gray-200"
              }`}
              placeholder="Soyadınız"
            />
            {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
              errors.email ? "border-red-500 focus:ring-red-100" : "border-gray-200"
            }`}
            placeholder="email@example.com"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Şifrə *</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange("password", e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
                errors.password ? "border-red-500 focus:ring-red-100" : "border-gray-200"
              }`}
              placeholder="Ən azı 8 simvol"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Şifrə Təsdiqi *</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
              className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
                errors.confirmPassword ? "border-red-500 focus:ring-red-100" : "border-gray-200"
              }`}
              placeholder="Şifrəni təsdiqlə"
            />
            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">FİN Kodu *</label>
          <input
            type="text"
            value={formData.finCode}
            onChange={(e) => handleInputChange("finCode", e.target.value.replace(/\D/g, ""))}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
              errors.finCode ? "border-red-500 focus:ring-red-100" : "border-gray-200"
            }`}
            placeholder="1234567"
            maxLength={7}
          />
          {errors.finCode && <p className="text-red-500 text-xs mt-1">{errors.finCode}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ş/V Seriyası</label>
          <input
            type="text"
            value={formData.idSerial}
            onChange={(e) => handleInputChange("idSerial", e.target.value.toUpperCase())}
            className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
              errors.idSerial ? "border-red-500 focus:ring-red-100" : "border-gray-200"
            }`}
            placeholder="AZE"
            maxLength={3}
          />
          {errors.idSerial && <p className="text-red-500 text-xs mt-1">{errors.idSerial}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Ş/V Nömrəsi</label>
        <input
          type="text"
          value={formData.idNumber}
          onChange={(e) => handleInputChange("idNumber", e.target.value.replace(/\D/g, ""))}
          className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
            errors.idNumber ? "border-red-500 focus:ring-red-100" : "border-gray-200"
          }`}
          placeholder="1234567"
          maxLength={7}
        />
        {errors.idNumber && <p className="text-red-500 text-xs mt-1">{errors.idNumber}</p>}
      </div>

      {/* Terms and Privacy */}
      <div className="space-y-3">
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="terms"
            checked={formData.agreeTerms}
            onChange={(e) => handleInputChange("agreeTerms", e.target.checked)}
            className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
          />
          <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer">
            <a href="#" className="text-primary-600 hover:underline">İstifadə Şərtləri</a> ilə razıyam
          </label>
        </div>
        {errors.agreeTerms && <p className="text-red-500 text-xs mt-1">{errors.agreeTerms}</p>}
        
        <div className="flex items-start space-x-2">
          <input
            type="checkbox"
            id="privacy"
            checked={formData.agreePrivacy}
            onChange={(e) => handleInputChange("agreePrivacy", e.target.checked)}
            className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500"
          />
          <label htmlFor="privacy" className="text-sm text-gray-700 cursor-pointer">
            <a href="#" className="text-primary-600 hover:underline">Məxfiyyət Siyasəti</a> ilə razıyam
          </label>
        </div>
        {errors.agreePrivacy && <p className="text-red-500 text-xs mt-1">{errors.agreePrivacy}</p>}
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-md mx-auto"
    >
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary-600 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Geri qayıt
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center space-x-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
            step >= 1 ? "bg-primary-500 text-white" : "bg-gray-200 text-gray-500"
          }`}>
            1
          </div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
            step >= 2 ? "bg-primary-500 text-white" : "bg-gray-200 text-gray-500"
          }`}>
            2
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Qeydiyyatdan Keçin
        </h2>

        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              step === 1 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            }`}
            disabled={step === 1}
          >
            Geri
          </button>

          {step === 1 && (
            <button
              onClick={() => setStep(2)}
              className="px-6 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Növbəti
            </button>
          )}

          {step === 2 && (
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="px-6 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span className="ml-2">Qeydiyyat...</span>
                </div>
              ) : (
                "Qeydiyyat Tamamla"
              )}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Register;
