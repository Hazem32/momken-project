import React from "react";
import CountUp from "./CountUp";

type Counter = {
  icon: React.ReactNode;
  value: number;
  label: string;
};

type CounterSectionProps = {
  backgroundImage: string;
  counters: Counter[];
};

const CounterSection = ({ backgroundImage, counters }: CounterSectionProps) => {
  return (
    <div
      dir="rtl"
      className="relative w-full min-h-[50vh] flex items-center justify-center"
    >
      {/* الخلفية */}
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      ></div>

      {/* الطبقة السوداء الشفافة */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* المحتوى */}
      <div className="relative w-[80%] mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-y-0 py-10 text-white text-center md:text-right">
        {counters.map((counter, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center justify-center md:justify-end"
          >
            <div className="text-amber-400 text-5xl md:text-6xl mb-3 md:mb-0 md:mt-2">
              {counter.icon}
            </div>
            <div className="md:pr-6 flex flex-col items-center md:items-end">
              <CountUp
                from={0}
                to={counter.value}
                duration={2}
                className="count-up-text text-[35px] md:text-[45px]"
              />
              <p className="text-[18px] md:text-[22px]">{counter.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CounterSection;
