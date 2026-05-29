import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sliders,
  Calculator,
  Calendar,
  DollarSign,
  ArrowRight,
  Info,
} from "lucide-react";

const Step4 = ({ onNext, formData, setFormData }) => {
  const [selectedAmount, setSelectedAmount] = useState(
    formData.approvedAmount || 5000,
  );
  const [selectedMonths, setSelectedMonths] = useState(12);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [interestRate, setInterestRate] = useState(24);

  // Calculate monthly payment and total payment
  useEffect(() => {
    const calculatePayment = () => {
      const monthlyRate = interestRate / 100 / 12;
      let calculatedMonthlyPayment = 0;
      let calculatedTotalPayment = 0;

      if (monthlyRate > 0) {
        calculatedMonthlyPayment =
          (selectedAmount *
            monthlyRate *
            Math.pow(1 + monthlyRate, selectedMonths)) /
          (Math.pow(1 + monthlyRate, selectedMonths) - 1);
      } else {
        // Handle zero interest rate case, simple division
        calculatedMonthlyPayment = selectedAmount / selectedMonths;
      }

      calculatedTotalPayment = calculatedMonthlyPayment * selectedMonths;

      setMonthlyPayment(Math.round(calculatedMonthlyPayment * 100) / 100);
      setTotalPayment(Math.round(calculatedTotalPayment * 100) / 100);
    };

    calculatePayment();
  }, [selectedAmount, selectedMonths, interestRate]);

  // Update interest rate based on loan term
  useEffect(() => {
    if (selectedMonths <= 12) {
      setInterestRate(18);
    } else if (selectedMonths <= 24) {
      setInterestRate(21);
    } else if (selectedMonths <= 36) {
      setInterestRate(24);
    } else {
      setInterestRate(27);
    }
  }, [selectedMonths]);

  const handleNext = () => {
    setFormData((prev) => ({
      ...prev,
      selectedAmount,
      selectedMonths,
      monthlyPayment,
      totalPayment,
      interestRate,
    }));
    onNext();
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("az-AZ", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const AmountSlider = () => (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-3">
        <label className="text-sm font-semibold text-gray-700 flex items-center">
          <DollarSign className="w-4 h-4 mr-2" />
          Kredit məbləği
        </label>
        <span className="text-lg font-bold text-primary-600">
          {formatAmount(selectedAmount)} ₼
        </span>
      </div>

      <div className="relative">
        <input
          type="range"
          min={1000}
          max={formData.maxAmount || 15000}
          step={100}
          value={selectedAmount}
          onChange={(e) => setSelectedAmount(Number(e.target.value))}
          className="slider w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>1,000 ₼</span>
          <span>{formatAmount(formData.maxAmount || 15000)} ₼</span>
        </div>
      </div>

      {/* Quick amount buttons */}
      <div className="grid grid-cols-4 gap-2 mt-4">
        {[1000, 3000, 5000, formData.maxAmount || 10000].map((amount) => (
          <button
            key={amount}
            onClick={() => setSelectedAmount(amount)}
            className={`py-2 px-3 text-xs rounded-lg border-2 transition-all ${
              selectedAmount === amount
                ? "border-primary-500 bg-primary-50 text-primary-700 font-semibold"
                : "border-gray-200 bg-white text-gray-600 hover:border-primary-300"
            }`}
          >
            {formatAmount(amount)} ₼
          </button>
        ))}
      </div>
    </div>
  );

  const MonthsSlider = () => (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-3">
        <label className="text-sm font-semibold text-gray-700 flex items-center">
          <Calendar className="w-4 h-4 mr-2" />
          Ödəniş müddəti
        </label>
        <span className="text-lg font-bold text-primary-600">
          {selectedMonths} ay
        </span>
      </div>

      <div className="relative">
        <input
          type="range"
          min={3}
          max={60}
          step={3}
          value={selectedMonths}
          onChange={(e) => setSelectedMonths(Number(e.target.value))}
          className="slider w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>3 ay</span>
          <span>60 ay</span>
        </div>
      </div>

      {/* Quick months buttons */}
      <div className="grid grid-cols-4 gap-2 mt-4">
        {[6, 12, 24, 36].map((months) => (
          <button
            key={months}
            onClick={() => setSelectedMonths(months)}
            className={`py-2 px-3 text-xs rounded-lg border-2 transition-all ${
              selectedMonths === months
                ? "border-primary-500 bg-primary-50 text-primary-700 font-semibold"
                : "border-gray-200 bg-white text-gray-600 hover:border-primary-300"
            }`}
          >
            {months} ay
          </button>
        ))}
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
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0.9, rotate: -5 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-primary-100 to-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <Sliders className="w-8 h-8 text-primary-600" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Kredit Parametrləri
        </h2>
        <p className="text-gray-600">Sizə uyğun məbləğ və müddəti seçin</p>
      </div>

      <div className="card space-y-6">
        {/* Amount Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <AmountSlider />
        </motion.div>

        {/* Months Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <MonthsSlider />
        </motion.div>

        {/* Payment Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-4 border border-gray-200"
        >
          <h3 className="flex items-center text-sm font-semibold text-gray-700 mb-4">
            <Calculator className="w-4 h-4 mr-2" />
            Ödəniş hesablaması
          </h3>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Aylıq ödəniş:</span>
              <span className="text-lg font-bold text-primary-600">
                {formatAmount(monthlyPayment)} ₼
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">
                İllik faiz dərəcəsi:
              </span>
              <span className="text-sm font-semibold text-gray-700">
                {interestRate}%
              </span>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-gray-200">
              <span className="text-sm text-gray-600">Ümumi ödəniş:</span>
              <span className="text-lg font-bold text-gray-900">
                {formatAmount(totalPayment)} ₼
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">Ümumi faiz məbləği:</span>
              <span className="text-sm text-gray-600">
                {formatAmount(totalPayment - selectedAmount)} ₼
              </span>
            </div>
          </div>
        </motion.div>

        {/* Interest Rate Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-3"
        >
          <div className="flex items-start space-x-2">
            <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-blue-700 font-medium mb-1">
                Faiz dərəcəsi haqqında:
              </p>
              <ul className="text-xs text-blue-600 space-y-1">
                <li>• 3-12 ay: 18% illik faiz</li>
                <li>• 13-24 ay: 21% illik faiz</li>
                <li>• 25-36 ay: 24% illik faiz</li>
                <li>• 37-60 ay: 27% illik faiz</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="pt-2"
        >
          <button
            onClick={handleNext}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <span>Bu şərtlərlə davam et</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      {/* Bottom note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 text-center"
      >
        <p className="text-xs text-gray-500">
          Bütün hesablamalar təxminidir və dəqiq məbləğ müqavilə zamanı müəyyən
          edilir
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Step4;
