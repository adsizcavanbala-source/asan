import React from "react";
import { motion } from "framer-motion";
import { Shield, Lock, CheckCircle } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full mt-12 pb-10 relative"
    >
      {/* Primary Trust Elements */}
      <div className="flex flex-wrap justify-center items-center gap-3 mb-5 px-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="trust-badge"
        >
          <Lock className="w-4 h-4" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold">256-bit Təhlükəsizlik</span>
            <span className="text-[10px] text-gray-500">
              Bank səviyyəli SSL şifrələmə
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="trust-badge"
        >
          <Shield className="w-4 h-4" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold">
              Təhlükəsiz və Etibarlı
            </span>
            <span className="text-[10px] text-gray-500">
              Məlumatlarınız yalnız kredit üçün istifadə olunur
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          className="trust-badge"
        >
          <CheckCircle className="w-4 h-4" />
          <div className="flex flex-col leading-tight">
            <span className="text-xs font-semibold">Mərkəzi Bank nəzarəti</span>
            <span className="text-[10px] text-gray-500">
              Rəsmi lisenziyalı kredit təşkilatı
            </span>
          </div>
        </motion.div>
      </div>

      {/* Legal & Guarantee Block */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="px-4 mb-5"
      >
        <div className="max-w-3xl mx-auto bg-white/80 border border-gray-200 rounded-2xl p-4 text-left shadow-sm">
          <h4 className="text-xs font-semibold text-gray-800 mb-2">
            Hüquqi məlumat və tam zəmanət
          </h4>
          <p className="text-[11px] text-gray-600 mb-1">
            AzKredo MMC, Azərbaycan Respublikası Mərkəzi Bankı tərəfindən
            verilmiş
            <span className="font-semibold"> №00-123</span> saylı lisenziya
            əsasında fəaliyyət göstərən rəsmi kredit təşkilatıdır. Bütün
            əməliyyatlar Azərbaycan Respublikasının qanunvericiliyinə uyğun
            şəkildə aparılır.
          </p>
          <p className="text-[11px] text-gray-600 mb-1">
            VÖEN: <span className="font-semibold">723582003</span>, Hüquqi
            ünvan: Bakı şəhəri, Nizami küçəsi 1. Müraciətiniz elektron qaydada
            qeydə alınır və Mərkəzi Bankın müəyyən etdiyi tələblərə uyğun
            qiymətləndirilir.
          </p>
          <p className="text-[11px] text-gray-600 mb-1">
            <span className="font-semibold text-gray-800">Tam şəffaflıq:</span>{" "}
            Bütün faiz, cərimə və ödəniş şərtləri müqavilədə açıq
            şəkildə göstərilir.
          </p>
          <p className="text-[11px] text-gray-600">
            <span className="font-semibold text-gray-800">
              Məsuliyyətli kreditləşmə:
            </span>{" "}
            Kreditin verilməsi barədə qərar təqdim etdiyiniz məlumatlar, kredit
            tarixçəniz və gəliriniz nəzərə alınmaqla fərdi qaydada qəbul edilir.
            Onlayn ilkin təsdiq
            <span className="font-semibold">
              {" "}
              kreditin verilməsinə son zəmanət deyil
            </span>
            .
          </p>
        </div>
      </motion.div>

      {/* Age & Risk Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.4 }}
        className="text-center px-4 mb-4"
      >
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Kredit xidmətləri yalnız 18 yaşdan yuxarı, Azərbaycan Respublikası
            vətəndaşları üçün təqdim edilir. Gecikmiş ödənişlər müqavilədə
            nəzərdə tutulan cərimə və əlavə faizlərə səbəb ola bilər. Kredit
            götürməzdən əvvəl aylıq ödəniş öhdəliyinizi diqqətlə hesablayın.
          </p>
        </div>
      </motion.div>

      {/* Static License Line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.4 }}
        className="text-center px-4"
      >
        <div className="max-w-2xl mx-auto">
          <p className="text-[11px] text-gray-500 leading-relaxed">
            © {currentYear} AzKredo. Azərbaycan Respublikası Mərkəzi Bankı
            tərəfindən verilmiş №00-123 saylı lisenziya əsasında fəaliyyət
            göstərir. Bütün hüquqlar qorunur.
          </p>

          <div className="mt-3 pt-2 border-t border-gray-200 flex flex-col items-center space-y-1 text-[11px] text-gray-400">
            <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1">
              <span>VÖEN: 723582003</span>
              <span>•</span>
              <span>Lisenziya №00-123</span>
              <span>•</span>
              <span>E-mail: info@azkredo.az</span>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1">
              <span>İş saatları: 09:00 - 18:00 (B.e. - C.a.)</span>
              <span>•</span>
              <span>Dəstək: iş saatlarında aktivdir</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.12, scale: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-40 h-1 bg-gradient-to-r from-transparent via-primary-300 to-transparent rounded-full"
      />
    </motion.footer>
  );
};

export default Footer;
