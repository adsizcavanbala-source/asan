import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  CreditCard,
  ArrowLeft,
  LogOut,
  CheckCircle,
  Clock,
  AlertCircle,
  DollarSign,
  FileText,
  Settings,
} from "lucide-react";

const Dashboard = ({ user, onBack, onLogout }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState("");

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("az-AZ").format(amount);
  };

  const handlePayment = () => {
    if (!paymentAmount || parseFloat(paymentAmount) <= 0) {
      alert("Ödəniş məbləğini daxil edin");
      return;
    }

    // Simulate payment processing
    alert(`${formatAmount(paymentAmount)} ₼ ödənişiniz uğurla həyata keçirildi!`);
    setShowPaymentModal(false);
    setPaymentAmount("");
  };

  const calculateProgress = () => {
    if (!user.activeLoan) return 0;
    const paidAmount = user.activeLoan.paidMonths * user.activeLoan.monthlyPayment;
    const totalAmount = user.activeLoan.amount;
    return (paidAmount / totalAmount) * 100;
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* User Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-600">FİN: {user.finCode}</p>
              <p className="text-sm text-gray-600">{user.phone}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      {user.hasActiveCredit && user.activeLoan && (
        <>
          {/* Active Loan Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Aktiv Kredit</h3>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                {user.activeLoan.id}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-primary-100 text-sm">Ümumi məbləğ</p>
                <p className="text-2xl font-bold">
                  {formatAmount(user.activeLoan.amount)} ₼
                </p>
              </div>
              <div>
                <p className="text-primary-100 text-sm">Qalıq məbləğ</p>
                <p className="text-2xl font-bold">
                  {formatAmount(user.activeLoan.remainingAmount)} ₼
                </p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span>Ödənilən: {user.activeLoan.paidMonths}/{user.activeLoan.totalMonths} ay</span>
                <span>{Math.round(calculateProgress())}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-white rounded-full h-2 transition-all duration-500"
                  style={{ width: `${calculateProgress()}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-primary-100">Aylıq ödəniş</p>
                <p className="font-semibold">{formatAmount(user.activeLoan.monthlyPayment)} ₼</p>
              </div>
              <div>
                <p className="text-primary-100">Növbəti ödəniş</p>
                <p className="font-semibold">{user.activeLoan.nextPaymentDate}</p>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            <button
              onClick={() => setShowPaymentModal(true)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <DollarSign className="w-5 h-5" />
              <span>Ödəniş Et</span>
            </button>
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Kredit Tarixçəsi</span>
            </button>
          </motion.div>
        </>
      )}

      {!user.hasActiveCredit && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-50 rounded-2xl border border-gray-200 p-8 text-center"
        >
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Aktiv Krediniz Yoxdur
          </h3>
          <p className="text-gray-600 mb-6">
            Yeni kredit müraciəti etmək üçün aşağıdakı düyməyə basın
          </p>
          <button
            onClick={onBack}
            className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Yeni Kredit Müraciəti
          </button>
        </motion.div>
      )}
    </div>
  );

  const renderPaymentHistory = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Ödəniş Tarixçəsi</h3>
      
      {/* Mock payment history */}
      <div className="space-y-3">
        {[
          { date: "25.01.2026", amount: 450, status: "paid", method: "Bank kartı" },
          { date: "25.12.2025", amount: 450, status: "paid", method: "Bank köçürməsi" },
          { date: "25.11.2025", amount: 450, status: "paid", method: "Bank kartı" },
          { date: "25.10.2025", amount: 450, status: "paid", method: "Bank kartı" },
        ].map((payment, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl border border-gray-100 p-4 flex items-center justify-between"
          >
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                payment.status === "paid" ? "bg-emerald-100" : "bg-yellow-100"
              }`}>
                {payment.status === "paid" ? (
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Clock className="w-5 h-5 text-yellow-600" />
                )}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{formatAmount(payment.amount)} ₼</p>
                <p className="text-sm text-gray-600">{payment.method}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">{payment.date}</p>
              <p className={`text-xs font-medium ${
                payment.status === "paid" ? "text-emerald-600" : "text-yellow-600"
              }`}>
                {payment.status === "paid" ? "Ödənilib" : "Gözləyir"}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Hesab Tənzimləmələri</h3>
      
      <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad</label>
          <input
            type="text"
            value={user.name}
            disabled
            className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">FİN Kodu</label>
          <input
            type="text"
            value={user.finCode}
            disabled
            className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Telefon</label>
          <input
            type="tel"
            value={user.phone}
            disabled
            className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50"
          />
        </div>

        <div className="pt-4 border-t border-gray-200">
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200">
            Şifrəni Dəyiş
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-primary-600 transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Geri qayıt
        </button>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Şəxsi Kabinet</h2>
        
        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
          {[
            { id: "overview", label: "Ümumi Baxış", icon: User },
            { id: "payments", label: "Ödənişlər", icon: CreditCard },
            { id: "settings", label: "Tənzimləmələr", icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-white text-primary-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "overview" && renderOverview()}
        {activeTab === "payments" && renderPaymentHistory()}
        {activeTab === "settings" && renderSettings()}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-4">Ödəniş Et</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ödəniş Məbləği (₼)
              </label>
              <input
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                placeholder={formatAmount(user.activeLoan?.monthlyPayment || 0)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>

            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Qeyd:</strong> Aylıq ödəniş: {formatAmount(user.activeLoan?.monthlyPayment || 0)} ₼
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
              >
                Ləğv Et
              </button>
              <button
                onClick={handlePayment}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200"
              >
                Ödə
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Dashboard;
