import React from "react";

type Value = {
  image: string;
  title: string;
};

type ValuesProps = {
  values: Value[];
};

const Values = ({ values }: ValuesProps) => {
  return (
    <div dir="rtl" className="bg-white py-20">
      <div className="w-[80%] mx-auto">
        <h1 className="text-center text-[32px] md:text-[40px] text-amber-500">
          قيم المؤسسة
        </h1>

        <p className="text-gray-400 text-[15px] md:text-[17px] text-center mt-3">
          مؤسسة ممكن للأشخاص ذوى الإعاقة هى بيئة مرحبة ودودة و محفزة للتعلم و الاندماج
        </p>

        <p className="text-amber-400 text-[20px] md:text-[22px] text-center mt-5 mb-8">
          يلتزم جميع موظفيها وأعضاء مجلس أمنائها:
        </p>

        {/* Responsive grid */}
        <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-10 md:gap-20 pt-10">
          {values.map((value, index) => (
            <div key={index} className="relative flex items-center md:max-w-[33.3%] w-full md:w-auto">
              <img src={value.image} className="w-[50px] h-[50px] md:w-[60px] md:h-[60px]" />

              {/* decorative lines */}
              <div className="absolute border-l border-l-gray-300 h-[45px] md:h-[50px] right-[65px] md:right-20 top-3"></div>
              <div className="absolute border-l-4 border-l-amber-400 h-[35px] md:h-[40px] right-[64px] md:right-[77px] top-4"></div>

              <div className="text-right pr-6 md:pr-10 flex flex-col">
                <h3 className="text-[18px] md:text-[22px] text-blue-950 font-bold mt-3 md:mt-5">
                  {value.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center md:justify-end pt-16 pb-10">
          <button className="relative group px-4 py-2 md:px-6 md:py-3 text-sm md:text-lg border-2 border-amber-400 text-gray-500 bg-transparent overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
            <div className="absolute bottom-0 left-0 w-full h-full bg-amber-400 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
            <div className="absolute top-0 right-0 w-full h-full bg-amber-400 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">
              اضغط لمشاهدة المزيد
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Values;
