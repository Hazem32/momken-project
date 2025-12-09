import Header from "../components/ui/Header";
import AboutBgImg from "@/assets/images/Momken-img-home.jpg";
import ActCard from "../components/ui/ActCard";
import Defaultimg from "@/assets/images/Achievements1.jpg";
import { useEffect, useState } from "react";
import type { CardItem } from "@/api/modules/ActivitiesTypes";
import { getCardItem } from "@/api/requests/ActivitiesRequests";

function Activities() {
  const [actItems, setActItems] = useState<CardItem[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [newsData] = await Promise.all([getCardItem()]);
        setActItems(newsData);
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }

    fetchData();
  }, []);

const mappedAct = actItems.map((item: any) => {
  const rawHtml = item.description || "";
  const cleaned = rawHtml
    .replace(/<\/?(div|p)[^>]*>/gi, "\n") 
    .trim();

  return {
    image: item.image || Defaultimg,
    title: item.name || "",
    subtitle: cleaned,
    button: item.button || "اكتشف المزيد",
    id: item.id,
    CardTitle: item.CardTitle,
    fullContent: item.fullContent,
  };
});


  return (
    <>
      <Header
        title={"أنشطة و فعاليات"}
        subtitle={"الرئيسية"}
        subtitle2={"أنشطة و فعاليات"}
        bgImage={AboutBgImg}
      />

      <ActCard
        SectionTitle="أنشطة وفعاليات"
        SectionSubtitle="الأنشطة التي تقوم بها المؤسسة (تدريب ابناء المؤسسة من ذوي الإعاقة، توزيع كراتين بنك الطعام،إلخ)، الفعاليات الخارجية التي تشارك فيها المؤسسة (المتاحف وغيره)"
        items={mappedAct}
      />
    </>
  );
}

export default Activities;
