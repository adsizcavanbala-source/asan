import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Calculator as CalculatorIcon,
  TrendingUp,
  Info,
  DollarSign,
  Calendar,
  Percent,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const CreditCalculator = ({ onBack, onStart }) => {
  const [amount, setAmount] = useState(10000);
  const [months, setMonths] = useState(12);
  const [interestRate, setInterestRate] = useState(18);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const interestRates = [
    { months: 6, rate: 30 },
    { months: 12, rate: 24 },
    { months: 18, rate: 22 },
    { months: 24, rate: 20 },
    { months: 36, rate: 18 },
    { months: 48, rate: 16 },
    { months: 60, rate: 14 },
  ];

  useEffect(() => {
    // Update interest rate based on months
    const rate = interestRates.find(r => r.months === months)?.rate || 18;
    setInterestRate(rate);
  }, [months]);

  useEffect(() => {
    // Calculate monthly payment
    if (amount > 0 && months > 0) {
      const monthlyRate = interestRate / 100 / 12;
      const monthlyPayment = amount * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      setMonthlyPayment(monthlyPayment);
      
      const totalPayment = monthlyPayment * months;
      setTotalPayment(totalPayment);
      
      const totalInterest = totalPayment - amount;
      setTotalInterest(totalInterest);
      
      setShowResults(true);
    } else {
      setMonthlyPayment(0);
      setTotalPayment(0);
      setTotalInterest(0);
      setShowResults(false);
    }
  }, [amount, months, interestRate]);

  const formatAmount = (num) => {
    return new Intl.NumberFormat("az-AZ").format(Math.round(num));
  };

  const handleAmountChange = (value) => {
    const numValue = parseInt(value) || 0;
    if (numValue >= 1000 && numValue <= 200000) {
      setAmount(numValue);
    }
  };

  const handleMonthsChange = (value) => {
    setMonths(parseInt(value));
  };

  const getRecommendation = () => {
    if (monthlyPayment > 0) {
      const monthlyIncome = monthlyPayment * 3; // Rule: payment should not exceed 33% of income
      return Math.ceil(monthlyIncome);
    }
    return 0;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-4xl mx-auto p-6"
    >
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary-600 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Geri qayıt
        </button>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-lg">
        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center">
            <CalculatorIcon className="w-8 h-8 mr-3 text-primary-600" />
            Kredit Kalkulyatoru
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kredit şərtlərini hesablayın və ən uyğun kredit təklifini seçin
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Left Column - Inputs */}
          <div className="space-y-6">
            {/* Amount Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kredit Məbləği (AZN)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200"
                  min="1000"
                  max="200000"
                  step="100"
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Minimum: 1,000 AZN</span>
                <span>Maksimum: 200,000 AZN</span>
              </div>
            </div>

            {/* Months Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kredit Müddəti (Ay)
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={months}
                  onChange={(e) => handleMonthsChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 appearance-none cursor-pointer"
                >
                  <option value={6}>6 ay</option>
                  <option value={12}>12 ay</option>
                  <option value={18}>18 ay</option>
                  <option value={24}>24 ay</option>
                  <option value={36}>36 ay</option>
                  <option value={48}>48 ay</option>
                  <option value={60}>60 ay</option>
                </select>
              </div>
            </div>

            {/* Interest Rate Display */}
            <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Percent className="w-5 h-5 text-primary-600 mr-2" />
                  <span className="text-sm font-medium text-gray-700">Faiz Dərəcəsi</span>
                </div>
                <div className="text-2xl font-bold text-primary-600">
                  {interestRate}%
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {showResults && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-primary-600" />
                  Hesablam Nəticələri
                </h3>

                <div className="space-y-4">
                  {/* Monthly Payment */}
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Aylıq Ödəniş</span>
                      <Info className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-primary-600">
                      {formatAmount(monthlyPayment)} AZN
                    </div>
                  </div>

                  {/* Total Payment */}
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Ümumi Ödəniş</span>
                      <DollarSign className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {formatAmount(totalPayment)} AZN
                    </div>
                  </div>

                  {/* Total Interest */}
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Ümumi Faiz</span>
                      <Percent className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-orange-600">
                      {formatAmount(totalInterest)} AZN
                    </div>
                  </div>

                  {/* Recommendation */}
                  {getRecommendation() > 0 && (
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="flex items-center mb-2">
                        <CheckCircle className="w-4 h-4 text-blue-600 mr-2" />
                        <span className="text-sm font-medium text-blue-800">
                          Təklif Edilə Bilməli
                        </span>
                      </div>
                      <div className="text-sm text-blue-700">
                        Aylıq gəliriniz ən azı{" "}
                        <span className="font-bold">{formatAmount(getRecommendation())} AZN</span>
                        {" "}olmalıdır
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {!showResults && (
              <div className="bg-gray-50 rounded-xl p-6 text-center">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  Kredit məbləğini və müddəti daxil edin və hesablam nəticələrini görün
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-3 gap-3">
          {[5000, 10000, 15000, 20000].map((presetAmount) => (
            <button
              key={presetAmount}
              onClick={() => setAmount(presetAmount)}
              className={`py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                amount === presetAmount
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              {formatAmount(presetAmount)} AZN
            </button>
          ))}
        </div>
      </div>

      {/* Apply Button */}
      <div className="mt-8 text-center">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
        >
          Kreditə Başla
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CreditCalculator;
