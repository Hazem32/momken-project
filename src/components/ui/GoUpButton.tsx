import { MdKeyboardArrowUp } from "react-icons/md";
import React, { useState, useEffect } from "react";

export default function GoUpButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 150);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const smoothScrollToTop = (duration: number) => {
    const step = window.scrollY / (duration / 40); 
    const interval = setInterval(() => {
      const current = window.scrollY;
      if (current > 0) {
        window.scrollTo(0, current - step);
      } else {
        clearInterval(interval);
      }
    }, 16);
  };

  const handleClick = () => {
    smoothScrollToTop(2000); 
  };

  return (
    <>
      {visible && (
        <button
          onClick={handleClick}
          className="fixed bottom-6 right-6 bg-amber-500 text-white w-[44px] h-[44px] flex items-center justify-center  hover:bg-blue-950 transition"
        >
          <MdKeyboardArrowUp size={40} />
        </button>
      )}
    </>
  );
}
