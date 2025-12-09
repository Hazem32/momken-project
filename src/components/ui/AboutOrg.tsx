import React from "react";
import breakLine from "@/assets/images/imgi_3_Line.png"; 


type AboutOrgProps = {
  content: { type: string; content?: string; role?: string; name?: string }[];
};

const AboutOrg: React.FC<AboutOrgProps> = ({ content }) => {
  return (
    <div dir="rtl" className="flex justify-center bg-white pt-20 px-4 sm:px-0">
      <div className="w-full sm:w-[80%] flex flex-col gap-8">
        {content.map((item, index) => {
          switch (item.type) {
            case "title":
              return (
                <h1
                  key={index}
                  className="text-[#44a954] text-[28px] sm:text-[40px]"
                >
                  {item.content}
                </h1>
              );

            case "paragraph":
              return (
                <p
                  key={index}
                  className="text-[14px] sm:text-[16px] text-[#777777] leading-relaxed whitespace-pre-line"
                >
                  {item.content}
                </p>
              );

            case "signature":
              return (
                <div key={index} className="flex flex-col sm:flex-row gap-1 sm:gap-4">
                  <h6 className="text-amber-400 text-[14px] sm:text-[16px]">{item.role}</h6>
                  <h6 className="text-[14px] sm:text-[16px]">{item.name}</h6>
                </div>
              );

            case "break":
              return (
                <div key={index} className="w-full">
                  <img src={breakLine} className="mx-auto" />
                </div>
              );

            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};

export default AboutOrg;
