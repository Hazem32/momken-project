import Goals from "../components/ui/Goals";
import aboutImage from "@/assets/images/about-1.jpg"
import Carousel from "../components/ui/Carousel";
import img1 from "@/assets/images/Slider1.jpg";
import img2 from "@/assets/images/Slider2.jpg";
import img3 from "@/assets/images/Momken-img-home.jpg";
import Tabs from "../components/ui/Tabs";
import VolunteerImage from "@/assets/images/volunteer.jpg";
import VolunteerSection from "../components/ui/VolunteerSection";
import CounterSection from "../components/ui/CounerSection";
import FactsImage from "@/assets/images/facts.jpg";
import CardsSection from "../components/ui/CardsSection";
import { useEffect, useState } from "react";
import type {goals, counters, values, cards, CarouselItem, Protocol} from "@/api/modules/HomeTypes"
import { getGoals, getCards, getCounters, getValues, getCarousel, getProtocol } from "@/api/requests/HomeRequests";
import Values from "../components/ui/Values";
import ProtocolsSection from "@/components/ui/ProtocolsSection";


function Home() {
  const [goals, setGoals] = useState<goals[]>([]);
  const [cards, setCards] = useState<cards[]>([]);
  const [values, setValues] = useState<values[]>([]);
  const [counters, setCounters] = useState<counters[]>([]);
  const [carouselItems, setCarouselItems] = useState<CarouselItem[]>([]);
  const [protocols, setProtocol] = useState<Protocol[]>([]);


  useEffect (()=> {
    async function fetchData() {
      try {
        const [goalsData] = await Promise.all([
          getGoals(),
        ]);
          setGoals(goalsData)
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }
    fetchData();
  }, []);

    useEffect (()=> {
    async function fetchData() {
      try {
        const [cardsData] = await Promise.all([
          getCards(),
        ]);
          setCards(cardsData)
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }
    fetchData();
  }, []);

    useEffect (()=> {
    async function fetchData() {
      try {
        const [valuesData] = await Promise.all([
          getValues(),
        ]);
          setValues(valuesData)
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }
    fetchData();
  }, []);

    useEffect (()=> {
    async function fetchData() {
      try {
        const [countersData] = await Promise.all([
          getCounters(),
        ]);
          setCounters(countersData)
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }
    fetchData();
  }, []);

        useEffect (()=> {
    async function fetchData() {
      try {
        const [CarouselData] = await Promise.all([
          getCarousel(),
        ]);
          setCarouselItems(CarouselData)
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }
    fetchData();
  }, []);

      useEffect (()=> {
    async function fetchData() {
      try {
        const [ProtocolData] = await Promise.all([
          getProtocol(),
        ]);
          setProtocol(ProtocolData)
      } catch (error) {
        console.error("حدث خطأ أثناء جلب البيانات:", error);
      }
    }
    fetchData();
  }, []);

  const images = [img1, img2, img3];
  const tabs = ["عن المؤسسة", "رؤيتنا", "رسالتنا"];
  const tabContent = {
    "عن المؤسسة": "مؤسسة ممكن للأشخاص ذوي الإعاقة هي مؤسسة مصرية تنموية غير هادفة للربح مشهرة بوزارة التضامن الاجتماعي برقم 4440 لسنة 2012، تهدف المؤسسة إلى العمل على تحسين جودة حياة الأشخاص ذوي الإعاقة من الأطفال والشباب وأسرهم، والعمل على توفير حياة آمنة ذات جودة للأشخاص ذوي الإعاقة بعد وفاة والديهم. ولتحقيق ذلك تعمل على تنمية مهاراتهم طبقا لبرامج تعلم فردية يصممها وينفذها فريق عمل من الأخصائيين والاستشاريين طبقا لكل حالة، وتهدف البرامج إلى تعزيز النمو الشخصي والاعتماد على الذات والاستقلالية لدى الأشخاص ذوي الإعاقة ودمجهم في المجتمع ودعمهم للمشاركة فيه بأفضل ما لديهم من قدرات. وإيمانا بأن الأسرة هي الداعم الرئيس للأشخاص ذوى الإعاقة جنبا إلى جنب مع كل المعنيين، فإن المؤسسة تولى إهتماما بالغا بتأهيل الأسر للتعامل مع أبنائها من ذوي الإعاقة بشكل تربوى سليم من خلال التدريبات وورش العمل ولقاءات الدعم الأسري، وتعمل على تمكينهم اقتصاديا من خلال مشروعاتها.",
    "رؤيتنا": "أن نكون الوجهة الأولي لكل من يبحث عن برامج تأهيل متميزة للدمج المجتمعى فى كافة المجالات  ",
    "رسالتنا": " تقديم حلول تربوية ونفسية تساهم فى تمكين الأشخاص ذوي الإعاقة للوصول إلى إمكاناتهم الكاملة وتساعد الأسرة على تحقيق ذلك معهم، لإحداث نقلة نوعية فى مستوى جودة الحياة للأسرة وذلك من خلال تسخير قدراتنا المتطورة وخبراتنا الممتدة في المجال والعمل على توسيع المشاركة المجتمعية ",
  }

  return (
    <>

    

      <Carousel
        images={carouselItems.map(item => item.image)}
        texts={carouselItems.map(item => item.text || "")}
        interval={3000}
      />

    <Tabs
      title="عن المؤسسة "
      subtitle="مؤسسة تنموية مصرية "
      tabs={tabs}
      tabContent={tabContent}
      image={aboutImage}
    />

    <Goals goals={goals} />

    <CounterSection backgroundImage={FactsImage} counters={counters} />

  
    <Values values={values} />

    <CardsSection cards={cards} />;

    <VolunteerSection backgroundImage={VolunteerImage} />

    <ProtocolsSection protocols ={protocols}/>

    </>
  );
}

export default Home;

