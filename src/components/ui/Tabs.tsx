import React, { useState } from "react";

type TabsProps = {
  title: string;
  subtitle: string;
  tabs: string[];
  tabContent: Record<string, string>;
  image: string;
};

const Tabs = ({ title, subtitle, tabs, tabContent, image }: TabsProps) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <div dir="rtl" className="flex justify-center my-10 px-4">
      <div className="w-full sm:w-[80%] flex flex-col-reverse md:flex-row-reverse items-start gap-10">
        <div className="flex flex-col md:w-1/2 w-full text-right">
          <div className="mb-6">
            <p className="text-amber-400 text-lg md:text-[22px] font-semibold">{title}</p>
            <h2 className="text-blue-950 text-2xl md:text-[40px] font-semibold">{subtitle}</h2>
          </div>
          <div className="flex flex-col w-full self-end">
            <div className="flex flex-row w-full border-b border-gray-300 text-blue-950">
              {tabs.map((tab, index) => (
                <button
                  key={`tab-${index}`}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 text-sm md:text-[18px] py-2 transition-all
                    hover:text-amber-400 hover:border-amber-400 hover:border-b-4
                    ${
                      activeTab === tab
                        ? "border-b-4 border-amber-400 text-amber-400"
                        : "border-b-2 border-transparent"
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="mt-6 text-gray-600 text-sm md:text-base text-justify leading-relaxed">
              {tabContent[activeTab]}
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src={image}
            alt="About"
            className="w-[90%] sm:w-[80%] h-auto object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Tabs;
