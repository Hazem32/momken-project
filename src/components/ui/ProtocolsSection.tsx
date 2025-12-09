import  { useEffect, useState, type JSX } from "react";
import img10 from "@/assets/images/Gamyet-Zahret-October.png";
import img11 from "@/assets/images/HandiCap-International.png";
import img12 from "@/assets/images/Nahdet-Abnaa-BolakDkror.png";

type Protocol = {
  image: string;
  org: string;
  description: string;
  note: string;
};



export default function ProtocolsSection(Protocol: any){
  const protocols = [
    {
      image: img10,
      org: "جمعية زهرة أكتوبر",
      description:
        "التعاون المشترك في المجال الانساني والثقافي وتبادل الخبرات ونشر الوعي واقامة المؤتمرات والاحتفالات والندوات والرحلات والمعارض",
      note: "بروتوكول تعاون مع",
    },
    {
      image: img11,
      org: "مؤسسة الهانديكاب انترناشيونال",
      description: "الهدف من البروتوكول تدريب على البناء المؤسسي",
      note: "بروتوكول تعاون مع",
    },
    {
      image: img12,
      org: "جمعية نهضة أبناء بولاق الدكرور",
      description:
        "التعاون المشترك في المجال الانساني والثقافي وتبادل الخبرات ونشر الوعي واقامة المؤتمرات والاحتفالات والندوات والرحلات والمعارض",
      note: "بروتوكول تعاون مع",
    },
  ];

  const [items, setItems] = useState(protocols);

  useEffect(() => {
    if (window.innerWidth < 1024) return; // only auto-scroll on large screens

    const interval = setInterval(() => {
      const first = items[0];
      const rest = items.slice(1);
      setItems([...rest, first]);
    }, 6000);

    return () => clearInterval(interval);
  }, [items]);

  return (
    <section dir="rtl" className="bg-white py-16 overflow-hidden">
      <div className="text-center mb-10">
        <h1 className="text-[32px] md:text-[40px] text-amber-500 font-bold">
          بروتوكولات
        </h1>
      </div>

      <div className="w-[80%] mx-auto overflow-hidden">
        <div className="flex gap-10 animate-slide">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 w-[100%] sm:w-[45%] md:w-[30%] flex-shrink-0"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={item.image}
                  alt={item.org}
                  className="h-20 w-20 object-contain"
                />
                <div className="flex flex-col">
                  <h3 className="text-[18px] md:text-[20px] text-blue-950 font-bold">
                    {item.note}
                  </h3>
                  <p className="border-b pb-2 text-[15px] md:text-[16px] text-gray-400 italic">
                    {item.org}
                  </p>
                </div>
              </div>
              <p className="text-[15px] md:text-[16px] text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
