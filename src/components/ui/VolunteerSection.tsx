import React from "react";
import VolunteerForm from "./VolunteerForm";

type VolunteerSectionProps = {
  backgroundImage: string;
};

export default function VolunteerSection({ backgroundImage }: VolunteerSectionProps) {
  return (
    <section dir="rtl" className="relative w-full">
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-black/50" />


      <div className="relative w-[80%] mx-auto min-h-[70vh] md:min-h-[70vh] py-12 md:py-0">

        <div className="md:absolute md:top-0 md:right-0 md:w-[35%] h-full w-full z-20">
          <div className="bg-amber-400 p-6 md:p-10 h-full flex flex-col justify-center">
            <VolunteerForm />
            <div className="pt-4">
              <button className="relative w-full group px-4 py-2 md:px-6 md:py-3 text-sm md:text-lg border border-white text-white bg-transparent overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-white origin-top scale-y-0 group-hover:scale-y-100 transition-transform"></div>
                <div className="absolute bottom-0 left-0 w-full h-full bg-white origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-white origin-left scale-x-0 group-hover:scale-x-100 transition-transform"></div>
                <div className="absolute top-0 right-0 w-full h-full bg-white origin-right scale-x-0 group-hover:scale-x-100 transition-transform"></div>
                <span className="relative z-10 group-hover:text-amber-400 transition-colors duration-300">
                  كن متطوعا
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="md:absolute md:left-0 md:top-1/4 md:max-w-[55%] w-full z-20 mt-8 md:mt-0">
          <p className="text-[18px] md:text-[20px] text-amber-400 mb-2">كن متطوعا</p>
          <h2 className="text-[20px] md:text-[28px] font-bold text-white mb-4">
            دعونا نصنع الفارق في حياة الآخرين
          </h2>
          <p className="text-[16px] md:text-[18px] text-white/90">
            دعوة للمشاركة الإيجابية لخدمة المجتمع
          </p>
        </div>
      </div>
    </section>
  );
}
