import { useParams } from "react-router-dom";
import AboutBgImg from "@/assets/images/Momken-img-home.jpg";
import Header from "./Header";
import Defaultimg from "@/assets/images/Achievements1.jpg";
import { useEffect, useState } from "react";
import { getCardItem } from "@/api/requests/ActivitiesRequests";

export default function DetailsCard() {
  const { id } = useParams();
  const [selectedCard, setSelectedCard] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      try {
  
        const [newsData] = await Promise.all([getCardItem()]);
        const mapped = newsData.map((item: any) => ({
          id: item.id?.toString(),
          title: item.name || "",
          CardTitle: item.CardTitle || "فعالية",
          image: item.image || Defaultimg,
          fullContent: item.richContent || item.fullContent || "لا يوجد محتوى متاح",
        }));
        const found = mapped.find((item: any) => item.id === id);
        setSelectedCard(found);
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }

    fetchData();
  }, [id]);

  if (!selectedCard)
    return <p className="text-center mt-10">جارٍ التحميل...</p>;

  return (
    <>
      <Header
        title="أنشطة و فعاليات"
        subtitle="الرئيسية"
        subtitle2="أنشطة و فعاليات"
        bgImage={AboutBgImg}
      />

      <div dir="rtl" className="w-full flex justify-center min-h-screen">
        <div className="flex flex-col w-[70%] mt-10">
          <h1 className="text-amber-500 text-[40px] mb-4">{selectedCard.CardTitle}</h1>

          <div className="bg-[#f3f6ff] ">
            {selectedCard.image && (
              <img
                src={selectedCard.image}
                alt={selectedCard.title}
                className="w-[50%] mb-4"
              />
            )}
<div className="p-6 relative">
  <div className="absolute top-1.5 right-2 h-[calc(100%-5px)] w-px bg-black/15"></div>
  <div className="absolute top-1/2 -translate-y-1/2 right-[8px] h-10 w-[3px] bg-[#FDBE33]"></div>

  <h2 className="text-blue-950 font-bold text-[24px] mb-3">
    {selectedCard.title}
  </h2>

  <div
    className="text-[#777777] text-[17px] leading-relaxed"
    dangerouslySetInnerHTML={{ __html: selectedCard.fullContent }}
  ></div>
</div>

          </div>
        </div>
      </div>
    </>
  );
}
