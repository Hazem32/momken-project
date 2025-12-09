import React from "react";

type CardProps = {
  image: string;
  title: string;
  description: string;
};

type CardsSectionProps = {
  cards: CardProps[];
};

export default function CardsSection({ cards }: CardsSectionProps) {
  return (
    <div dir="rtl" className="bg-white py-10 flex flex-wrap justify-center gap-10">
      {cards.map((card, index) => (
        <div
          key={index}
          className="w-[500px] bg-gray-100 overflow-hidden flex flex-col"
        >
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-[360px] object-cover"
          />
          <div className="p-4 pr-10 text-justify pt-10 flex flex-col flex-grow">
            <h3 className="text-lg font-bold text-blue-950 mb-2 text-[25px]">
              {card.title}
            </h3>
            <p className="text-gray-600 text-sm text-[16px] flex-grow">
              {card.description}
            </p>
            <div className="pt-4 self-end">
              <button className="relative group px-4 py-2 md:px-6 md:py-3 text-sm md:text-lg border-2 border-amber-400 text-gray-500 bg-transparent overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
                <div className="absolute bottom-0 left-0 w-full h-full bg-amber-400 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
                <div className="absolute top-0 right-0 w-full h-full bg-amber-400 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
                <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                  اكتشف المزيد
                </span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
