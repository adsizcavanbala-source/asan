import React from "react";
import { motion } from "framer-motion";

const TechLogos = () => {
  const logos = [
    // Programming Languages
    { name: "JavaScript", category: "Языки программирования", color: "bg-yellow-400" },
    { name: "TypeScript", category: "Языки программирования", color: "bg-blue-500" },
    { name: "Python", category: "Языки программирования", color: "bg-blue-600" },
    { name: "Java", category: "Языки программирования", color: "bg-red-600" },
    { name: "C++", category: "Языки программирования", color: "bg-blue-700" },
    { name: "C#", category: "Языки программирования", color: "bg-purple-600" },
    { name: "Go", category: "Языки программирования", color: "bg-cyan-500" },
    { name: "Rust", category: "Языки программирования", color: "bg-orange-600" },
    { name: "Swift", category: "Языки программирования", color: "bg-orange-500" },
    { name: "Kotlin", category: "Языки программирования", color: "bg-purple-700" },
    { name: "Ruby", category: "Языки программирования", color: "bg-red-500" },
    { name: "PHP", category: "Языки программирования", color: "bg-indigo-600" },
    
    // Frontend Frameworks
    { name: "React", category: "Frontend", color: "bg-cyan-400" },
    { name: "Vue.js", category: "Frontend", color: "bg-green-500" },
    { name: "Angular", category: "Frontend", color: "bg-red-600" },
    { name: "Next.js", category: "Frontend", color: "bg-gray-900" },
    { name: "Svelte", category: "Frontend", color: "bg-orange-500" },
    { name: "Tailwind CSS", category: "Frontend", color: "bg-cyan-500" },
    { name: "Bootstrap", category: "Frontend", color: "bg-purple-600" },
    
    // Backend Frameworks
    { name: "Node.js", category: "Backend", color: "bg-green-600" },
    { name: "Express.js", category: "Backend", color: "bg-gray-800" },
    { name: "Django", category: "Backend", color: "bg-green-900" },
    { name: "Flask", category: "Backend", color: "bg-gray-600" },
    { name: "Spring Boot", category: "Backend", color: "bg-green-600" },
    { name: "Laravel", category: "Backend", color: "bg-red-500" },
    
    // Databases
    { name: "PostgreSQL", category: "Базы данных", color: "bg-blue-700" },
    { name: "MySQL", category: "Базы данных", color: "bg-blue-500" },
    { name: "MongoDB", category: "Базы данных", color: "bg-green-500" },
    { name: "Redis", category: "Базы данных", color: "bg-red-600" },
    { name: "Elasticsearch", category: "Базы данных", color: "bg-yellow-500" },
    
    // Cloud & DevOps
    { name: "AWS", category: "Cloud & DevOps", color: "bg-orange-500" },
    { name: "Google Cloud", category: "Cloud & DevOps", color: "bg-blue-600" },
    { name: "Azure", category: "Cloud & DevOps", color: "bg-blue-500" },
    { name: "Docker", category: "Cloud & DevOps", color: "bg-blue-600" },
    { name: "Kubernetes", category: "Cloud & DevOps", color: "bg-blue-700" },
    { name: "Terraform", category: "Cloud & DevOps", color: "bg-purple-600" },
    
    // Mobile
    { name: "React Native", category: "Mobile", color: "bg-cyan-400" },
    { name: "Flutter", category: "Mobile", color: "bg-blue-600" },
    { name: "Swift", category: "Mobile", color: "bg-orange-500" },
    { name: "Kotlin", category: "Mobile", color: "bg-purple-700" },
    
    // Tools & Others
    { name: "Git", category: "Инструменты", color: "bg-red-600" },
    { name: "GitHub", category: "Инструменты", color: "bg-gray-900" },
    { name: "VS Code", category: "Инструменты", color: "bg-blue-600" },
    { name: "Figma", category: "Инструменты", color: "bg-purple-500" },
    { name: "Jira", category: "Инструменты", color: "bg-blue-500" },
    { name: "Slack", category: "Инструменты", color: "bg-purple-600" },
  ];

  const categories = [...new Set(logos.map(logo => logo.category))];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Texnologiya Logoları
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          İşlədiyimiz müasir texnologiyalar və istifadə etdiyimiz alətlər
        </p>
      </div>

      {/* Categories */}
      {categories.map((category, categoryIndex) => (
        <div key={category} className="mb-12">
          <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
            {category}
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {logos
              .filter(logo => logo.category === category)
              .map((logo, index) => (
                <motion.div
                  key={`${category}-${logo.name}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.3, 
                    delay: categoryIndex * 0.1 + index * 0.05 
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)" 
                  }}
                  className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex flex-col items-center space-y-3">
                    {/* Logo Placeholder */}
                    <div className={`w-16 h-16 ${logo.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-shadow duration-300`}>
                      {logo.name.substring(0, 2).toUpperCase()}
                    </div>
                    
                    {/* Logo Name */}
                    <div className="text-center">
                      <h4 className="font-semibold text-gray-900 text-sm group-hover:text-primary-600 transition-colors duration-200">
                        {logo.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {logo.category}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      ))}

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 text-white text-center"
      >
        <h3 className="text-2xl font-bold mb-4">
          Hər bir texnologiya üzrə mütəxəssislər
        </h3>
        <p className="text-primary-100 max-w-2xl mx-auto mb-6">
          Komandamız 50+ proqramlaşdırma dilində və texnologiyada 
          dərin biliklərə malikdir və müasir standartlara uyğun 
          keyfiyyətli həllər təqdim edir.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { number: "50+", label: "Texnologiya" },
            { number: "15+", label: "Proqramlaşdırma dili" },
            { number: "10+", label: "İl təcrübə" },
            { number: "100+", label: "Uğurlu proyekt" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4"
            >
              <div className="text-2xl font-bold mb-1">{stat.number}</div>
              <div className="text-sm text-primary-100">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TechLogos;
