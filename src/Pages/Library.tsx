import Header from "../components/ui/Header"
import AboutBgImg from "@/assets/images/Momken-img-home.jpg"
import LibraryCard from "../components/ui/LibraryCard";
import img1 from "@/assets/images/imgi_5_Childeren-Version.png"
import img2 from "@/assets/images/imgi_4_New-Job.png"
import img3 from "@/assets/images/imgi_3_Childeren-Guide.png"
import img4 from "@/assets/images/imgi_2_Learning-Difficulties-Counselor.png"
import img5 from "@/assets/images/imgi_8_EESE.png"
import img6 from "@/assets/images/imgi_7_Language-Games-for-Preschool-Childeren.png"
import img7 from "@/assets/images/imgi_6_Infant-Version.png"
import img8 from "@/assets/images/imgi_5_Childeren-Version.png"
import img9 from "@/assets/images/imgi_10_Behavior-modification-strategies.png"
import img10 from "@/assets/images/imgi_9_EESE-Part.png"

function Library(){
    return(
        <>
<Header 
title={"المكتبة"}
subtitle={"الرئيسية"}
subtitle2={"المكتبة"}
bgImage={AboutBgImg}
/>

<LibraryCard
        items={[
          {
            img: img1,
            title: "نسخة الأطفال",
            subtitle: "من عمر ثلاث سنوات الى عمر 15 سنة",
          },
                    {
            img: img2,
            title: "مقياس الصورة الجانبية",
            subtitle: "للتواصل الوظيفي",
          },
                    {
            img: img3,
            title: "دليل تطبيق الأنشطة مع الأطفال",
            subtitle: "انشطة هامة جدا للتربية الجنسية للاطفال من عمر 10 سنوات الي 13 سنة",
          },          {
            img: img4,
            title: "المرشد في صعوبات التعلم",
            subtitle: "كتاب لا غني عنه للمتخصصين",
          },          {
            img: img5,
            title: "اداة تقييم وتعريف ببرنامج لوفاس",
            subtitle: "الجزء الأول",
          },          {
            img: img6,
            title: "الألعاب اللغوية",
            subtitle: "للإطفال ما قبل المدرسة",
          },          {
            img: img7,
            title: "نسخة الرضع",
            subtitle: "من عمر الميلاد الى عمر ستة أشهر",
          },          {
            img: img8,
            title: "الطفولة المبكرة",
            subtitle: "من عمر سبعة أشهر الى عمر 35 شهر",
          },          {
            img: img9,
            title: "إستراتيجيات تعديل السلوك",
            subtitle: "الجزء الثالث",
          },          {
            img: img10,
            title: "مقياس فاينلاند للسلوك التكيفي",
            subtitle: "الجزء الثاني",
          },

        ]}

        />
    </>
     )
}

export default Library;