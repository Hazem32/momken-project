import React from "react";

type HeaderProps = {
  title: string;
  subtitle?: string;
  subtitle2?: string;
  bgImage?: string;
  children?: React.ReactNode;
};

const Header: React.FC<HeaderProps> = ({ title, subtitle, subtitle2, bgImage, children }) => {
  return (
    <div
      dir="rtl"
      className="relative w-full h-[60vh] flex items-center text-amber-400 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: bgImage ? `url(${bgImage})` : "none",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content container */}
      <div className="relative z-10 w-[80%] mt-5 mx-auto flex flex-col">
        {/* Title stays left-aligned as before */}
        <h1 className="text-[60px] font-bold mb-2">{title}</h1>

        {/* Centered line + subtitles */}
        <div className="flex flex-col items-center w-full mt-2">
          {/* Decorative line */}
          <div className="w-24 h-0.5 bg-amber-400 mb-2"></div>

          {/* Subtitles */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-[22px] text-gray-200">
            {subtitle && (
              <a href="#" className="hover:text-amber-400 cursor-pointer">
                {subtitle}
              </a>
            )}
            {subtitle && subtitle2 && <span>|</span>}
            {subtitle2 && (
              <a href="#" className="hover:text-amber-400 cursor-pointer">
                {subtitle2}
              </a>
            )}
          </div>
        </div>
        {children && <div className="mt-4">{children}</div>}
      </div>
    </div>
  );
};

export default Header;
