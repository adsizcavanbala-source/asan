import React from "react";
import azKredoLogo from "../assets/azkredo-logo.png";

const Logo = ({ className = "h-8 w-auto", showText = true }) => {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="flex-shrink-0">
        <img
          src={azKredoLogo}
          alt="AzKredo"
          className="w-10 h-10 rounded-lg object-cover border border-emerald-100 shadow-sm"
        />
      </div>

      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col">
          <span className="text-xl font-bold gradient-text leading-none">
            AzKredo
          </span>
          <span className="text-xs text-gray-500 leading-none">
            Kredit Təşkilatı
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
