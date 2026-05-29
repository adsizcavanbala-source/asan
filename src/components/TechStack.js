import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Cpu,
  Shield,
  Cloud,
  Smartphone,
  Zap,
  Package,
} from "lucide-react";

const TechStack = () => {
  const technologies = [
    // Frontend Technologies
    {
      category: "Frontend",
      icon: Code2,
      color: "from-blue-500 to-blue-600",
      items: [
        { name: "React.js", level: 95, description: "Основной фреймворк" },
        { name: "TypeScript", level: 85, description: "Типизация" },
        { name: "Tailwind CSS", level: 90, description: "Стилизация" },
        { name: "Framer Motion", level: 80, description: "Анимации" },
        { name: "Next.js", level: 75, description: "SSR/SSG" },
      ],
    },
    // Backend Technologies
    {
      category: "Backend",
      icon: Database,
      color: "from-green-500 to-green-600",
      items: [
        { name: "Node.js", level: 90, description: "Runtime среда" },
        { name: "Express.js", level: 85, description: "Web фреймворк" },
        { name: "Python", level: 80, description: "Django/FastAPI" },
        { name: "Java", level: 75, description: "Spring Boot" },
        { name: "Go", level: 70, description: "Высокая производительность" },
      ],
    },
    // Database Technologies
    {
      category: "Базы данных",
      icon: Database,
      color: "from-purple-500 to-purple-600",
      items: [
        { name: "PostgreSQL", level: 85, description: "Основная СУБД" },
        { name: "MongoDB", level: 80, description: "NoSQL" },
        { name: "Redis", level: 75, description: "Кэширование" },
        { name: "MySQL", level: 70, description: "Классическая СУБД" },
        { name: "Elasticsearch", level: 65, description: "Поиск" },
      ],
    },
    // DevOps & Cloud
    {
      category: "DevOps & Cloud",
      icon: Cloud,
      color: "from-orange-500 to-orange-600",
      items: [
        { name: "Docker", level: 85, description: "Контейнеризация" },
        { name: "Kubernetes", level: 75, description: "Оркестрация" },
        { name: "AWS", level: 80, description: "Облачная инфраструктура" },
        { name: "CI/CD", level: 70, description: "Автоматизация" },
        { name: "Terraform", level: 65, description: "IaC" },
      ],
    },
    // Mobile Development
    {
      category: "Mobile",
      icon: Smartphone,
      color: "from-pink-500 to-pink-600",
      items: [
        { name: "React Native", level: 85, description: "Кроссплатформа" },
        { name: "Flutter", level: 75, description: "Google фреймворк" },
        { name: "Swift", level: 70, description: "iOS нативный" },
        { name: "Kotlin", level: 70, description: "Android нативный" },
        { name: "PWA", level: 80, description: "Прогрессивные веб-приложения" },
      ],
    },
    // Security
    {
      category: "Безопасность",
      icon: Shield,
      color: "from-red-500 to-red-600",
      items: [
        { name: "JWT", level: 85, description: "Аутентификация" },
        { name: "OAuth 2.0", level: 80, description: "Авторизация" },
        { name: "SSL/TLS", level: 90, description: "Шифрование" },
        { name: "OWASP", level: 75, description: "Стандарты безопасности" },
        { name: "2FA", level: 80, description: "Двухфакторная аутентификация" },
      ],
    },
  ];

  const additionalSkills = [
    "GraphQL", "REST API", "WebSocket", "Microservices", "Serverless",
    "Blockchain", "Machine Learning", "AI Integration", "IoT", "AR/VR",
    "WebAssembly", "Rust", "C++", "C#", "PHP", "Ruby", "Scala",
    "Elixir", "Clojure", "Haskell", "Lisp", "Assembly", "R",
    "MATLAB", "Julia", "Dart", "Solidity", "Vyper", "Move",
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Texnologiyalar və Bacarıqlar
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Müasir veb texnologiyaları, proqramlaşdırma dilləri və 
          inkişaf metodları ilə tam təchiz edilmiş xidmət
        </p>
      </div>

      {/* Main Technologies Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {technologies.map((tech, index) => (
          <motion.div
            key={tech.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {/* Category Header */}
            <div className="flex items-center space-x-3 mb-6">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center`}>
                <tech.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">{tech.category}</h3>
            </div>

            {/* Technology Items */}
            <div className="space-y-4">
              {tech.items.map((item, itemIndex) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.name}</h4>
                      <p className="text-xs text-gray-600">{item.description}</p>
                    </div>
                    <span className="text-sm font-medium text-primary-600">
                      {item.level}%
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + itemIndex * 0.05 }}
                      className={`h-2 rounded-full bg-gradient-to-r ${tech.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Additional Skills Cloud */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8"
      >
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Əlavə Texnologiyalar və Alətlər
        </h3>
        <div className="flex flex-wrap gap-3 justify-center">
          {additionalSkills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.7 + index * 0.02 }}
              className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 border border-gray-200 hover:border-primary-300 hover:text-primary-600 transition-all duration-200 cursor-pointer"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {[
          { number: "50+", label: "Texnologiya", icon: Zap },
          { number: "15+", label: "Proqramlaşdırma dili", icon: Code2 },
          { number: "10+", label: "İl", icon: Cpu },
          { number: "100+", label: "Proyekt", icon: Package },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-lg"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TechStack;
