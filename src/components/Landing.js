import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  Smartphone,
  CreditCard,
  Users,
  CheckCircle,
  Calculator as CalculatorIcon,
} from "lucide-react";
import FloatingUI from "./FloatingUI";
import azKredoLogo from "../assets/azkredo-logo.png";

const Landing = ({ onStart }) => {
  return (
    <div id="apply" className="w-full">
      {/* HERO SECTION */}
      <section className="max-w-5xl mx-auto px-4 pt-4 pb-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Sol tərəf: mətn */}
          <div>
            <p className="text-[11px] font-semibold tracking-wide text-primary-600 uppercase mb-2">
              Mərkəzi Bank lisenziyalı onlayn kredit platforması
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              <span className="text-primary-600">AzKredo</span> - Online Kredit Xidmətləri
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mb-6 max-w-lg leading-relaxed">
              Azərbaycanın ilk rəqəmsal bank platforması. 5 dəqiqəyə kredit şəhadətnaməsi. 
              İstehlakat, nəqliyyat, təhsil və biznes kreditləri.
            </p>
            <div className="inline-flex items-center gap-2 mb-6 bg-white border border-emerald-100 rounded-xl px-3 py-2 shadow-sm">
              <img src={azKredoLogo} alt="AzKredo logo" className="w-8 h-8 rounded-lg object-cover" />
              <div className="text-left leading-tight">
                <p className="text-sm font-semibold text-gray-900">AzKredo</p>
                <p className="text-xs text-gray-500">Kredit Təşkilatı Azərbaycan</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={onStart}
                className="flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl shadow-lg hover:shadow-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 -translate-y-1"
              >
                <CreditCard className="w-5 h-5 text-white" />
                <span className="text-sm font-semibold">Kreditə Başla</span>
              </button>
              <button
                onClick={() => window.location.href = '#calculator'}
                className="flex items-center space-x-2 px-4 py-2 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-gray-50 transition-all duration-200"
              >
                <CalculatorIcon className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">Kalkulyator</span>
              </button>
            </div>
          </div>

          {/* Sağ tərəf: "app preview" kartı */}
          <div className="hidden md:flex justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-72 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 relative overflow-hidden"
            >
              {/* Phone Frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-2">
                <div className="bg-white rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">9:41</span>
                    <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                      <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-xs text-gray-600 mb-1">AzKredo</p>
                    <p className="text-sm font-semibold text-gray-900">Müştəri Dəstəyi</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500">Kredit Məbləği</span>
                      <span className="text-sm font-semibold">5,000 AZN</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500">Aylıq Ödəniş</span>
                      <span className="text-sm font-semibold">450 AZN</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500">Faiz</span>
                      <span className="text-sm font-semibold">18%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Necə İşləyir?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            3 sadəcədə kredit alın - asan, sürətli və təhlükəsiz
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">1</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Müraciət
            </h3>
            <p className="text-sm text-gray-600">
              Məlumatlarınızı daxil edin
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">2</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Yoxlanma
            </h3>
            <p className="text-sm text-gray-600">
              Məlumatlarınız təsdiqlənir
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">3</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Təklif
            </h3>
            <p className="text-sm text-gray-600">
              Şəxsi təklif alırsınız
            </p>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Niyə AzKredo?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Tam Təhlükəsizlik
            </h3>
            <p className="text-sm text-gray-600">
              Məlumatlarınız 256-bit şifrələmə ilə qorunur
            </p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Sürətli Xidmət
            </h3>
            <p className="text-sm text-gray-600">
              5 dəqiqəyə kredit təsdiqi və pulun hesabınıza köçürülməsi
            </p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Fərdi Yanaşma
            </h3>
            <p className="text-sm text-gray-600">
              Hər müştəriyə şəxsi şərtlər və aşağı faiz dərəcələri
            </p>
          </motion.div>
        </div>
      </section>

      {/* TRUST INDICATORS */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Etibarlıq
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Mərkəzi Bank lisenziyalı və 50,000+ müştəri tərəf edirik
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
            <span className="text-xs sm:text-sm font-medium text-gray-700">Mərkəzi Bank lisenziyalı</span>
          </div>
          <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
            <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            <span className="text-xs sm:text-sm font-medium text-gray-700">50,000+ müştəri</span>
          </div>
          <div className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-gray-200">
            <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
            <span className="text-xs sm:text-sm font-medium text-gray-700">AZN 50M-ə qədər</span>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block"
          >
            <button
              onClick={onStart}
              className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 active:scale-95 text-lg"
            >
              Kreditə Başla
            </button>
          </motion.div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            3 dəqiqəyə qərar, heç bir sənəd tələb olmur
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <FloatingUI />
    </div>
  );
};

export default Landing;
