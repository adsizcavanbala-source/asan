import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Pen,
  Shield,
  CheckCircle,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

const Step5 = ({ onNext, formData, setFormData }) => {
  const [signature, setSignature] = useState("");
  const [isAgreed, setIsAgreed] = useState(false);
  const [showContract, setShowContract] = useState(false);
  const [errors, setErrors] = useState({});

  const contractText = `
KREDIT MÜQAVILESI

1. TƏRƏFLƏR
1.1. Kreditör: AzKredo MMC (VÖEN: 723582003)
1.2. Borcalan: ${formData.firstName} ${formData.lastName} (FİN: ${formData.finCode}, Ş/V Seriya: ${formData.idSerial}, Ş/V Nömrə: ${formData.idNumber}, Telefon: ${formData.phone})

2. KREDIT ŞƏRTLƏRI
2.1. Kredit məbləği: ${new Intl.NumberFormat("az-AZ").format(formData.selectedAmount)} AZN
2.2. Kredit müddəti: ${formData.selectedMonths} ay
2.3. İllik faiz dərəcəsi: ${formData.interestRate}%
2.4. Aylıq ödəniş: ${new Intl.NumberFormat("az-AZ").format(formData.monthlyPayment)} AZN
2.5. Ümumi ödəniş məbləği: ${new Intl.NumberFormat("az-AZ").format(formData.totalPayment)} AZN

3. ÖDƏNİŞ QAYDASI
3.1. Ödəniş hər ayın 15-nə qədər həyata keçirilməlidir
3.2. Gecikmə halında gündəlik 0.1% cərimə tətbiq olunur
3.3. Ödəniş bank kartı və ya bank köçürməsi ilə edilə bilər

4. TƏRƏFLƏRIN HÜQUQ VƏ ÖHDƏLİKLƏRİ
4.1. Borcalan kredit məbləğını müqavilədə göstərilən müddətə ödəməyi öhdəsinə götürür
4.2. Kreditör kredit məbləğını 24 saat ərzində hesaba köçürməyi öhdəsinə götürür
4.3. Borcalan öz maliyyə vəziyyətində dəyişiklikləri kreditora bildirməlidir

5. MƏSULİYYƏT
5.1. Müqavilə şərtlərinin pozulması halında tərəflər Azərbaycan Respublikasının qanunvericiliyinə uyğun olaraq məsuliyyət daşıyırlar
5.2. Mübahisələr dostluq yolu ilə həll edilir, əks halda məhkəməyə müraciət edilir

6. DİGƏR ŞƏRTLƏR
6.1. Müqavilə Azərbaycan Respublikasının qanunvericiliyinə uyğun olaraq tərtiblənmişdir
6.2. Müqaviləyə dəyişikliklər yalnız yazılı razılıq əsasında edilir
6.3. Müqavilə imzalandığı gündən qüvvəyə minir

Müqavilə tarixi: ${new Date().toLocaleDateString("az-AZ")}
Müqavilə nömrəsi: AP-${Date.now().toString().slice(-6)}
  `;

  const handleSignatureChange = (e) => {
    const value = e.target.value;
    setSignature(value);

    if (errors.signature) {
      setErrors((prev) => ({
        ...prev,
        signature: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!signature.trim()) {
      newErrors.signature = "Ad və soyadınızı yazın";
    }

    if (!isAgreed) {
      newErrors.agreement = "Müqavilə şərtlərini qəbul etməlisiniz";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setFormData((prev) => ({
        ...prev,
        signature,
        contractAccepted: true,
        contractDate: new Date().toISOString(),
      }));
      onNext();
    }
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
          initial={{ scale: 0.9, rotate: -5 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-purple-100 to-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
        >
          <FileText className="w-8 h-8 text-purple-600" />
        </motion.div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Müqavilə və İmza
        </h2>
        <p className="text-gray-600">
          Kredit müqaviləsini oxuyub rəqəmsal imzanızı təqdim edin
        </p>
      </div>

      <div className="space-y-6">
        {/* Contract Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200"
        >
          <h3 className="text-sm font-semibold text-gray-800 mb-3">
            Müqavilə xülasəsi:
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Məbləğ:</span>
              <span className="font-semibold">
                {new Intl.NumberFormat("az-AZ").format(formData.selectedAmount)}{" "}
                ₼
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Müddət:</span>
              <span className="font-semibold">
                {formData.selectedMonths} ay
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Aylıq ödəniş:</span>
              <span className="font-semibold">
                {new Intl.NumberFormat("az-AZ").format(formData.monthlyPayment)}{" "}
                ₼
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Faiz dərəcəsi:</span>
              <span className="font-semibold">
                {formData.interestRate}% illik
              </span>
            </div>
          </div>
        </motion.div>

        {/* Contract Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="mb-4">
            <button
              onClick={() => setShowContract(!showContract)}
              className="w-full flex items-center justify-between p-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm font-medium text-gray-700">
                {showContract ? "Müqaviləni gizlə" : "Müqaviləni oxu"}
              </span>
              <motion.div
                animate={{ rotate: showContract ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-4 h-4 text-gray-500" />
              </motion.div>
            </button>
          </div>

          {showContract && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="contract-text mb-4"
            >
              <pre className="whitespace-pre-wrap text-xs leading-relaxed">
                {contractText}
              </pre>
            </motion.div>
          )}
        </motion.div>

        {/* Agreement Checkbox */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label className="flex items-start space-x-3 cursor-pointer">
            <div className="flex-shrink-0 mt-1">
              <input
                type="checkbox"
                checked={isAgreed}
                onChange={(e) => {
                  setIsAgreed(e.target.checked);
                  if (errors.agreement) {
                    setErrors((prev) => ({ ...prev, agreement: "" }));
                  }
                }}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
            </div>
            <div className="text-sm">
              <p className="text-gray-700">
                Mən yuxarıdakı müqavilə şərtlərini oxudum, başa düşdüm və qəbul
                edirəm. Həmçinin şəxsi məlumatlarımın emal edilməsinə razılıq
                verirəm.
              </p>
            </div>
          </label>
          {errors.agreement && (
            <p className="text-red-500 text-xs mt-2 flex items-center">
              <AlertCircle className="w-3 h-3 mr-1" />
              {errors.agreement}
            </p>
          )}
        </motion.div>

        {/* Digital Signature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Ad və Soyad *
          </label>
          <div className="relative">
            <div
              className={`signature-area ${signature ? "signed" : ""} ${
                errors.signature ? "border-red-300" : ""
              }`}
            >
              {signature ? (
                <div className="text-center">
                  <Pen className="w-6 h-6 mx-auto mb-2 text-green-600" />
                  <p className="font-bold text-lg text-green-700 mb-1">
                    {signature}
                  </p>
                  <p className="text-xs text-green-600">
                    Ad və soyad yazıldı
                  </p>
                </div>
              ) : (
                <div>
                  <Pen className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500">
                    Adınızı və soyadınızı yazın
                  </p>
                </div>
              )}
            </div>

            <input
              type="text"
              value={signature}
              onChange={handleSignatureChange}
              placeholder={`${formData.firstName} ${formData.lastName}`}
              className={`input-field mt-3 ${
                errors.signature ? "border-red-500" : ""
              }`}
            />
          </div>
          {errors.signature && (
            <p className="text-red-500 text-xs mt-1 flex items-center">
              <AlertCircle className="w-3 h-3 mr-1" />
              {errors.signature}
            </p>
          )}
          <p className="text-xs text-gray-500 mt-2">
            Ad və soyadınız tam olmalıdır
          </p>
        </motion.div>

        {/* Security Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-green-50 border border-green-200 rounded-lg p-3"
        >
          <div className="flex items-start space-x-2">
            <Shield className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs text-green-700 font-medium mb-1">
                Təhlükəsizlik zəmanəti:
              </p>
              <p className="text-xs text-green-600">
                Rəqəmsal imzanız və bütün məlumatlarınız 256-bit SSL şifrələmə
                ilə qorunur. Bu müqavilə qanuni qüvvəyə malikdir.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={handleSubmit}
            disabled={!signature || !isAgreed}
            className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-semibold transition-all duration-200 ${
              signature && isAgreed
                ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:scale-95"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            <CheckCircle className="w-5 h-5" />
            <span>Müqaviləni təsdiqlə və davam et</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-4 text-center"
      >
        <p className="text-xs text-gray-500">
          İmzaladığınız müqavilə e-poçt ünvanınıza göndəriləcək
        </p>
      </motion.div>
    </motion.div>
  );
};

export default Step5;
