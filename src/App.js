import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Header from "./components/Header";
import ProgressIndicator from "./components/ProgressIndicator";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import Step4 from "./components/Step4";
import Step5 from "./components/Step5";
import Step6PayoutDetails from "./components/Step6PayoutDetails";
import Step7 from "./components/Step7";
import Footer from "./components/Footer";
import Landing from "./components/Landing";
import EnhancedChatWidget from "./components/EnhancedChatWidget";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Calculator from "./components/Calculator";
import About from "./components/About";
import FloatingLogo from "./components/FloatingLogo";
import OperatorConsole from "./components/OperatorConsole";

function App() {
  const [mode, setMode] = useState("landing");
  const [currentStep, setCurrentStep] = useState(1);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    finCode: "",
    idSerial: "",
    idNumber: "",
    phone: "+994 ",
    approvedAmount: 0,
    maxAmount: 0,
    selectedAmount: 0,
    selectedMonths: 12,
    monthlyPayment: 0,
    totalPayment: 0,
    interestRate: 18,
    cardNumber: "",
    payoutBank: "",
    payoutCardLast8: "",
    checkImage: null,
    depositAmount: "",
  });

  useEffect(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Handle routing based on hash
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#login") {
        setMode("login");
      } else if (hash === "#register") {
        setMode("register");
      } else if (hash === "#calculator") {
        setMode("calculator");
      } else if (hash === "#about") {
        setMode("about");
      } else if (hash === "#operator") {
        setMode("operator");
      } else if (hash === "#dashboard") {
        setMode("dashboard");
      } else if (hash === "#logout") {
        localStorage.removeItem("user");
        setUser(null);
        setMode("landing");
        window.location.hash = "";
      } else if (!hash || hash === "#") {
        setMode("landing");
      }
    };

    // Initial check
    handleHashChange();

    // Listen for hash changes
    window.addEventListener("hashchange", handleHashChange);
    
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setMode("dashboard");
  };

  const handleRegisterSuccess = (userData) => {
    setUser(userData);
    setMode("dashboard");
  };

  const handleLoginClick = () => {
    setMode("login");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setMode("landing");
    window.location.hash = "";
  };

  const handleBackToLanding = () => {
    window.location.hash = "";
    if (mode === "dashboard") {
      setMode("landing");
    } else if (mode === "login") {
      setMode("landing");
    } else {
      setMode("landing");
      setCurrentStep(1);
    }
  };

  const handleStartApplication = () => {
    window.location.hash = "";
    setMode("funnel");
    setCurrentStep(1);
  };

  const handleNextStep = () => {
    if (currentStep < 7) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1
            onNext={handleNextStep}
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 2:
        return <Step2 onNext={handleNextStep} formData={formData} />;
      case 3:
        return (
          <Step3
            onNext={handleNextStep}
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 4:
        return (
          <Step4
            onNext={handleNextStep}
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 5:
        return (
          <Step5
            onNext={handleNextStep}
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 6:
        return (
          <Step6PayoutDetails
            onNext={handleNextStep}
            onPrev={handlePrevStep}
            formData={formData}
            setFormData={setFormData}
          />
        );
      case 7:
        return (
          <Step7
            formData={formData}
            onPrev={handlePrevStep}
          />
        );
      default:
        return null;
    }
  };

  // DASHBOARD MODE
  if (mode === "dashboard") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
        <Header user={user} onLogout={handleLogout} onStartApplication={handleStartApplication} />
        <main className="flex-1 px-4 py-6 relative overflow-x-hidden">
          <Dashboard user={user} onBack={handleBackToLanding} onLogout={handleLogout} />
        </main>
        <Footer />
        <EnhancedChatWidget />
      </div>
    );
  }

  // LOGIN MODE
  if (mode === "login") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
        <Header user={user} onLogout={handleLogout} onStartApplication={handleStartApplication} />
        <main className="flex-1 flex items-center justify-center px-4 py-6 relative overflow-x-hidden">
          <Login onBack={handleBackToLanding} onLoginSuccess={handleLoginSuccess} />
        </main>
        <Footer />
        <EnhancedChatWidget />
      </div>
    );
  }

  // REGISTER MODE
  if (mode === "register") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
        <Header user={user} onLogout={handleLogout} onStartApplication={handleStartApplication} />
        <main className="flex-1 flex items-center justify-center px-4 py-6 relative overflow-x-hidden">
          <Register onBack={handleBackToLanding} onRegisterSuccess={handleRegisterSuccess} onLoginClick={handleLoginClick} />
        </main>
        <Footer />
        <EnhancedChatWidget />
      </div>
    );
  }

  // CALCULATOR MODE
  if (mode === "calculator") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
        <Header user={user} onLogout={handleLogout} onStartApplication={handleStartApplication} />
        <main className="flex-1 flex items-center justify-center px-4 py-6 relative overflow-x-hidden">
          <Calculator onBack={handleBackToLanding} onStart={handleStartApplication} />
        </main>
        <Footer />
        <EnhancedChatWidget />
      </div>
    );
  }

  // LANDING MODE

  // OPERATOR MODE
  if (mode === "operator") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
        <Header user={user} onLogout={handleLogout} onStartApplication={handleStartApplication} />
        <main className="flex-1 px-4 py-6 relative overflow-x-hidden">
          <OperatorConsole />
        </main>
        <Footer />
      </div>
    );
  }

  // ABOUT MODE
  if (mode === "about") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
        <Header user={user} onLogout={handleLogout} onStartApplication={handleStartApplication} />
        <main className="flex-1 flex items-center justify-center px-4 py-6 relative overflow-x-hidden">
          <About onBack={handleBackToLanding} />
        </main>
        <Footer />
        <EnhancedChatWidget />
      </div>
    );
  }

  // LANDING MODE
  if (mode === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
        {/* Header (Landing) */}
        <Header onStartApplication={handleStartApplication} />
        {/* Main Landing Content */}
        <main className="flex-1 flex flex-col justify-start relative overflow-x-hidden">
          {/* Background Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute top-12 right-4 sm:right-10 w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-xl"
            />
            <motion.div
              animate={{
                rotate: [360, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute bottom-24 sm:bottom-32 left-2 sm:left-4 w-40 h-40 sm:w-48 sm:h-48 bg-gradient-to-r from-green-200/20 to-blue-200/20 rounded-full blur-xl"
            />
            <motion.div
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-96 sm:h-96 bg-gradient-to-r from-primary-100/10 to-green-100/10 rounded-full blur-3xl"
            />
          </div>

          {/* Landing body */}
          <Landing
            onStart={handleStartApplication}
          />
        </main>
        <Footer />
        <EnhancedChatWidget />
      </div>
    );
  }

  // FUNNEL MODE
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
      {/* Header (Funnel) */}
      <Header onStartApplication={handleStartApplication} />
      {/* Funnel Main */}
      <main className="flex-1 flex flex-col justify-center px-2 sm:px-4 py-4 sm:py-6 relative overflow-x-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-16 sm:top-20 right-4 sm:right-10 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-r from-blue-200/20 to-purple-200/20 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-32 sm:bottom-40 left-6 sm:left-10 w-32 h-32 sm:w-40 sm:h-40 bg-gradient-to-r from-green-200/20 to-blue-200/20 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-96 sm:h-96 bg-gradient-to-r from-primary-100/10 to-green-100/10 rounded-full blur-3xl"
          />
        </div>

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ProgressIndicator currentStep={currentStep} totalSteps={7} />
        </motion.div>

        {/* Step Content */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{
                duration: 0.4,
                ease: "easeInOut",
              }}
              className="w-full"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Back Button (hidden on steps with custom navigation) */}
        {currentStep > 1 && currentStep !== 2 && currentStep !== 6 && currentStep !== 7 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center mt-4"
          >
            <button
              onClick={handlePrevStep}
              className="text-sm text-gray-500 hover:text-gray-700 underline transition-colors duration-200"
            >
              ← Əvvəlki addım
            </button>
          </motion.div>
        )}
      </main>

      <Footer />
      <EnhancedChatWidget />
      <FloatingLogo />

      {/* Global Loading Overlay - For step 2 */}
      <AnimatePresence>
        {currentStep === 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/5 z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Success Confetti Background - For step 6 */}
      <AnimatePresence>
        {currentStep === 7 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-gradient-to-br from-green-50/50 to-emerald-50/50 pointer-events-none z-0"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
