import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Shield,
  Users,
  TrendingUp,
  Award,
  Clock,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Building,
} from "lucide-react";

const About = ({ onBack }) => {
  const stats = [
    { number: "50,000+", label: "Müştəri", icon: Users },
    { number: "15+", label: "İl", icon: Award },
    { number: "99.9%", label: "Müştəri Məmnuniyyəti", icon: CheckCircle },
    { number: "24/7", label: "Dəstək Xidməti", icon: Clock },
    { number: "10M+", label: "Kredit Məbləği", icon: TrendingUp },
  ];

  const features = [
    {
      icon: Shield,
      title: "Tam Təhlükəsizlik",
      description: "Məlumatlarınız 256-bit şifrələmə ilə qorunur",
    },
    {
      icon: TrendingUp,
      title: "Sürətli Xidmət",
      description: "5 dəqiqəyə kredit təsdiqi və pulun hesabınıza köçürülməsi",
    },
    {
      icon: Users,
      title: "Fərdi Yanaşma",
      description: "Hər müştəriyə şəxsi şərtlər və aşağı faiz dərəcələri",
    },
    {
      icon: Clock,
      title: "24/7 Dəstək",
      description: "Hər gün, hər saat online dəstək xidməti",
    },
  ];

  const team = [
    {
      name: "Könüllü Rəşad",
      position: "CEO",
      description: "15+ il təcrübəsi bank sektorunda",
    },
    {
      name: "Əli Məmmədov",
      position: "CTO",
      description: "10+ il texnologiya və maliyyə idarəetmə təcrübəsi",
    },
    {
      name: "Nərminə Həsənova",
      position: "CFO",
      description: "12+ il maliyyə və audit sahəsində rəhbərlik",
    },
    ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-6xl mx-auto p-6"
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

      {/* Hero Section */}
      <div className="text-center mb-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
        >
          AzKredo Haqqımızda
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
        >
          Azərbaycanın ilk rəqəmsal bank platforması kimi, 
          biz etibarlılıqla, təhlükəsizlik və müştəri məmnuniyyətə 
          prioritet edirik.
        </motion.p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Features Section */}
      <div className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
          Niyə AzKredo?
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
          Peşəkar Komandamız
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 + 1 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-600">
                  {member.name.split(' ').map(n => n[0]).toUpperCase()}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-gray-600 mb-1">{member.position}</p>
                <p className="text-sm text-gray-600">{member.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl p-8 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Əlaqə Bilin
          </h2>
          <p className="text-primary-100 mb-8 max-w-2xl mx-auto">
            Sualarınız var? Bizim komandamız sizinə kömək etməyə hazırdır.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-primary-100" />
              <div>
                <h3 className="font-semibold">Əlaqə</h3>
                <p className="text-primary-100">Əməkdaşlarımız sizinlə əlaqə saxlayacaq</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-primary-100" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-primary-100">info@azkredo.az</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-primary-100" />
              <div>
                <h3 className="font-semibold">Ünvan</h3>
                <p className="text-primary-100">Bakı şəhəri, Nizami küçəsi 1</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
