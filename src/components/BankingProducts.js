import React from "react";
import { motion } from "framer-motion";
import {
  CreditCard,
  TrendingUp,
  Shield,
  Clock,
  Users,
  Calculator,
  Home,
  Car,
  GraduationCap,
  Briefcase,
  Building,
  Plane,
  ShoppingBag,
  Smartphone,
  Zap,
} from "lucide-react";

const BankingProducts = () => {
  const products = [
    {
      category: "İstehlakat Kreditləri",
      icon: Home,
      color: "from-blue-500 to-blue-600",
      items: [
        { name: "İpoteka Krediti", amount: "50,000 - 500,000 AZN", period: "10-30 il", rate: "6.9% - 12.9%" },
        { name: "Təmir Krediti", amount: "5,000 - 50,000 AZN", period: "6-60 ay", rate: "15% - 24%" },
        { name: "Məişəl Krediti", amount: "2,000 - 20,000 AZN", period: "12-48 ay", rate: "18% - 28%" },
      ],
    },
    {
      category: "Nəqliyyat Vasitələri",
      icon: Car,
      color: "from-green-500 to-green-600",
      items: [
        { name: "Avtomobil Krediti", amount: "10,000 - 100,000 AZN", period: "12-84 ay", rate: "8% - 15%" },
        { name: "İcarəyə Krediti", amount: "5,000 - 30,000 AZN", period: "12-48 ay", rate: "12% - 20%" },
        { name: "Motosiklet Krediti", amount: "2,000 - 15,000 AZN", period: "12-36 ay", rate: "18% - 25%" },
      ],
    },
    {
      category: "Təhsil Kreditləri",
      icon: GraduationCap,
      color: "from-purple-500 to-purple-600",
      items: [
        { name: "Tələbə Krediti", amount: "3,000 - 25,000 AZN", period: "12-48 ay", rate: "6% - 10%" },
        { name: "Magistratura Krediti", amount: "5,000 - 40,000 AZN", period: "24-60 ay", rate: "8% - 12%" },
        { name: "Xaricdə Təhsil", amount: "10,000 - 50,000 AZN", period: "12-60 ay", rate: "10% - 15%" },
      ],
    },
    {
      category: "Xüsusi Təkliflər",
      icon: Shield,
      color: "from-orange-500 to-orange-600",
      items: [
        { name: "Biznes Krediti", amount: "20,000 - 200,000 AZN", period: "12-60 ay", rate: "7% - 12%" },
        { name: "Kənd Təsərrüfatı", amount: "1,000 - 10,000 AZN", period: "6-24 ay", rate: "20% - 30%" },
        { name: "Aqrar Krediti", amount: "10,000 - 100,000 AZN", period: "12-84 ay", rate: "5% - 10%" },
      ],
    },
    {
      category: "Müştəri Xidmətləri",
      icon: Users,
      color: "from-pink-500 to-pink-600",
      items: [
        { name: "Kredit Kartları", amount: "500 - 20,000 AZN", period: "Dövri", rate: "12% - 24%" },
        { name: "Depozit Hesabları", amount: "Min 100 AZN", period: "Qeyri-müddətli", rate: "6% - 9%" },
        { name: "İnvestisiya Hesabları", amount: "Min 1,000 AZN", period: "3-60 ay", rate: "8% - 15%" },
      ],
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Sürətli Proses",
      description: "5 dəqiqəyə kredit qərarı",
    },
    {
      icon: Shield,
      title: "Təhlükəsizlik",
      description: "Məlumatlarınız tam qorunur",
    },
    {
      icon: Users,
      title: "Fərdi Yanaşma",
      description: "Hər müştəriyə xüsusi şərtlər",
    },
    {
      icon: Zap,
      title: "Rəqəmsiz Xidmət",
      description: "Heç bir gizli komissiya yoxdur",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Kredit Məhsullarımız
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Hər növ ehtiyac üçün uyğun kredit həlləri. İstehlakat, nəqliyyat, təhsil və biznes üçün.
        </p>
      </div>

      {/* Benefits */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {benefits.map((benefit, index) => (
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-center">{benefit.title}</h3>
              <p className="text-sm text-gray-600 text-center">{benefit.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, index) => (
          <motion.div
            key={product.category}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {/* Category Header */}
            <div className={`bg-gradient-to-r ${product.color} p-6 rounded-t-2xl`}>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <product.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{product.category}</h3>
              </div>
            </div>

            {/* Products List */}
            <div className="p-6 space-y-4">
              {product.items.map((item, itemIndex) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 + itemIndex * 0.05 }}
                  className="border-b border-gray-100 last:border-0 pb-4 last:pb-0"
                >
                  <div className="flex justify-between items-start space-x-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <span className="text-gray-600">Məbləğ: {item.amount}</span>
                        <span className="text-gray-600">Müddət: {item.period}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-primary-600">{item.rate}</div>
                      <div className="text-xs text-gray-500">faiz dərəcəsi</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="p-6 pt-0">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const element = document.getElementById('apply');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Müraciət Et
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Calculator Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mt-16 bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Kredit Kalkulyatoru
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            İstədiyinizinizə uyğun kredit şərtlərini hesablayın
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Calculator className="w-5 h-5 mr-2 text-primary-600" />
              Aylıq Ödəniş Hesablayın
            </h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Kredit Məbləği (AZN)</label>
                <input
                  type="number"
                  placeholder="10,000"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Müddət (Ay)</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option>6 ay</option>
                  <option>12 ay</option>
                  <option>18 ay</option>
                  <option>24 ay</option>
                  <option>36 ay</option>
                  <option>48 ay</option>
                  <option>60 ay</option>
                </select>
              </div>
              <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
                Hesabla
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-primary-600" />
              Kredit Bacarıqlığı
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Minimum kredit:</span>
                <span className="font-semibold">1,000 AZN</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Maksimum kredit:</span>
                <span className="font-semibold">200,000 AZN</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Minimum faiz:</span>
                <span className="font-semibold">6%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Maksimum faiz:</span>
                <span className="font-semibold">30%</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BankingProducts;
