import { useEffect, useRef, useState } from "react";

import { IoMdArrowDropright, IoMdArrowDropleft } from "react-icons/io";

type CarouselProps = {
  images: string[];
  texts?: string[];
  interval?: number;
};

const defaultTexts = [
  "مؤسسة ممكن للأشخاص ذوي الإعاقة",
  "المشاركة الكاملة والفعّالة في المجتمع",
  "نحو دمج وتمكين ذوي الهمم",
];

const CarouselWithHeader: React.FC<CarouselProps> = ({
  images,
  texts = defaultTexts,
  interval = 3000,
}) => {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => resetTimeout();
  }, [index, interval, images.length]);

  return (
    <div className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden">



      <div
        className="flex transition-transform duration-1000 ease-in-out h-full"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="w-full h-full shrink-0 relative">
            <img src={src} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50"></div>
          </div>
        ))}
      </div>


      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center">
        <h2 className="text-xl md:text-3xl font-bold">
          {texts[index % texts.length]}
        </h2>
      </div>

      <div className="absolute top-[60%] left-1/2 -translate-x-1/2">
        <button className="relative group px-4 py-2 md:px-6 md:py-3 text-sm md:text-lg border-2 border-amber-400 text-white bg-transparent overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
          <div className="absolute bottom-0 left-0 w-full h-full bg-amber-400 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
          <div className="absolute top-0 right-0 w-full h-full bg-amber-400 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
          <span className="relative z-10 group-hover:text-black transition-colors duration-300">
            تبرع الآن
          </span>
        </button>
      </div>


      <button
        onClick={() =>
          setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
        }
        className="group absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/30 text-amber-400 p-2 md:p-4 text-xl md:text-2xl hover:bg-amber-400/80 transition"
      >
        <IoMdArrowDropleft className="group-hover:text-white transition" />
      </button>


      <button
        onClick={() => setIndex((prev) => (prev + 1) % images.length)}
        className="group absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/30 text-amber-400 p-2 md:p-4 text-xl md:text-2xl hover:bg-amber-400/80 transition"
      >
        <IoMdArrowDropright className="group-hover:text-white transition" />
      </button>
    </div>
  );
};

export default CarouselWithHeader;
