import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";

const Login = ({ onBack, onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    finCode: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.finCode) {
      newErrors.finCode = "FİN kodu daxil edin";
    } else if (formData.finCode.length !== 7) {
      newErrors.finCode = "FİN kodu 7 rəqəm olmalıdır";
    }

    if (!formData.password) {
      newErrors.password = "Şifrə daxil edin";
    } else if (formData.password.length < 6) {
      newErrors.password = "Şifrə ən azı 6 simvol olmalıdır";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Check if user exists in registered users
      const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
      const user = registeredUsers.find(u => 
        u.finCode === formData.finCode && u.password === formData.password
      );

      if (user) {
        if (!user.isEmailVerified) {
          setErrors({ general: "Email ünvanınız hələ təsdiq edilməyib. Zəhmət olun." });
          setIsLoading(false);
          return;
        }

        // User exists and verified - login successful
        const userData = {
          finCode: user.finCode,
          phone: user.phone,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          hasActiveCredit: user.hasActiveCredit || false,
          activeLoan: user.hasActiveCredit ? {
            id: "AP-2024-001",
            amount: 5000,
            remainingAmount: 3200,
            monthlyPayment: 450,
            nextPaymentDate: "25.02.2026",
            interestRate: 18,
            startDate: "25.01.2024",
            endDate: "25.01.2026",
            totalMonths: 24,
            paidMonths: 4,
          } : null,
        };
        
        localStorage.setItem("user", JSON.stringify(userData));
        onLoginSuccess(userData);
      } else {
        setErrors({ general: "İstifadəçi tapılmadı. Zəhmət olun." });
      }

      setIsLoading(false);
    }, 1500);
  };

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

      {/* Form */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Daxil Olun
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* FİN Kodu */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              FİN Kodu
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={formData.finCode}
                onChange={(e) => handleInputChange("finCode", e.target.value.replace(/\D/g, ""))}
                className={`w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
                  errors.finCode ? "border-red-500 focus:ring-red-100" : "border-gray-200"
                }`}
                placeholder="1234567"
                maxLength={7}
              />
              {errors.finCode && <p className="text-red-500 text-xs mt-1">{errors.finCode}</p>}
            </div>
          </div>

          {/* Şifrə */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Şifrə
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className={`w-full pl-10 pr-12 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 ${
                  errors.password ? "border-red-500 focus:ring-red-100" : "border-gray-200"
                }`}
                placeholder="Şifrənizi daxil edin"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>
          </div>

          {/* General Error */}
          {errors.general && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <p className="text-red-700 text-sm">{errors.general}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span className="ml-2">Daxil olunur...</span>
              </div>
            ) : (
              "Daxil Olun"
            )}
          </button>
        </form>
      </div>

      {/* Register Link */}
      <div className="text-center mt-6">
        <p className="text-sm text-gray-600">
          Hesabınız yoxdur?{" "}
          <button
            onClick={() => window.location.href = '#register'}
            className="text-primary-600 hover:text-primary-700 font-medium hover:underline"
          >
            Qeydiyyatdan keçin
          </button>
        </p>
      </div>
    </motion.div>
  );
};

export default Login;
