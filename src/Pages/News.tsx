import AboutBgImg from "@/assets/images/Momken-img-home.jpg";
import Header from "../components/ui/Header";
import NewsStand from "../components/ui/NewsStand";
import { useEffect, useState } from "react";
import type { NewsItem } from "@/api/modules/NewsTypes";
import { getNewsItem } from "@/api/requests/NewsRequest";

function News() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [newsData] = await Promise.all([getNewsItem()]);
        setNewsItems(newsData);
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }
    fetchData();
  }, []);


  const mappedNews = newsItems.map((item:any) => ({
    image: item.image,       
    title: item.name,
    subtitle: item.description, 
  }));

  return (
    <>
      <Header
        title={"الأخبار"}
        subtitle={"الرئيسية"}
        subtitle2={"الأخبار"}
        bgImage={AboutBgImg}
      />

      <NewsStand
        SectionTitle="الأخبار"
        subtitle2=""
        items={mappedNews}   
      />
    </>
  );
}

export default News;
