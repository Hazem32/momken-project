import Header from "../components/ui/Header"
import AboutBgImg from "@/assets/images/Momken-img-home.jpg"
import NewsStand from "../components/ui/NewsStand";
import PartnersImg from "@/assets/images/imgi_2_379269.svg"
import ValuesSection from "../components/ui/ValuesSection";
import img1 from "@/assets/images/imgi_3_sos.png"
import img2 from "@/assets/images/imgi_4_Al-Mahrousa.png"
import img3 from "@/assets/images/imgi_5_Haky.png"
import img4 from "@/assets/images/imgi_6_Egyptian-Foundation.png"
import img5 from "@/assets/images/imgi_7_Community-Development.png"
import img6 from "@/assets/images/imgi_8_Amnna.png"
import img7 from "@/assets/images/imgi_9_Combined-families.png"
import img8 from "@/assets/images/imgi_10_Women's-Association.png"
import img9 from "@/assets/images/imgi_11_Awladna.png"
import img10 from "@/assets/images/imgi_12_Al-Kashafa-ElBahraia.png"
import img11 from "@/assets/images/imgi_13_Al-Moaassaa-Al-Dawlia.jpg"
import img12 from "@/assets/images/imgi_14_Ethad-AlMashroaat.png"
import img13 from "@/assets/images/imgi_15_Al-Magles-ElKawmy.png"
import img14 from "@/assets/images/imgi_16_Al-Magles-ElKawmy-llEnsan.png"
import img15 from "@/assets/images/imgi_17_Al-Magles-ElKawmy-Lltofoula.png"
import img16 from "@/assets/images/imgi_18_Mathaf-Gaber.jpg"
import img17 from "@/assets/images/imgi_19_Edaret-ElFonon.png"
import img18 from "@/assets/images/imgi_20_logo-egyptian-museum-cairo.png"
import img19 from "@/assets/images/imgi_21_Al-Markaz-ElKawmy.png"

function Partners(){
    return(
        <>
            <Header 
                title={"الجمعيات الشريكة"}
                subtitle={"الرئيسية"}
                subtitle2={"الجمعيات الشريكة"}
                bgImage={AboutBgImg}
            />

            
        <NewsStand
             SectionTitle={"الجمعيات الشريكة"}
             subtitle2="الهدف من الشراكة"
          items={[
            {image: PartnersImg, title:"بنك الطعام المصري ", subtitle:"التعاون في توفير مواد غذائية وتوزيعها على من ينطبق عليه الشروط بشكل موسيمي"},
          ]}
        />

        <ValuesSection
         title="المنظمات الشريكة"
         subtitle=""
         commitmentText=""
         titleColor="#44A954"
         items={[
            { title: "جمعية الهيئة المصرية لقرى الأطفال sos", img: img1 },
            {title: "جمعية نهضة المحروسه", img: img2 },
            {title: "حقي", img:img3},
            {title: "الجمعية المصرية لحقوق الصم ومترجمي الإشارة", img:img4},
            {title: "تنمية المجتمع المحلي بحلوان", img:img5},
            {title: "امنة بنت وهب", img:img6},
            {title: "الاسر المتألفة", img:img7},
            {title: "الجمعية النسائية بجامعة أسيوط", img:img8},
            {title: "مؤسسة أولادنا", img:img9},
            {title: "الكشافة البحرية بالجيزة", img:img10},
            {title: "المؤسسة الدولية لريادة الاعمال", img:img11},
            {title: "اتحاد المشروعات والحرف اليدوية", img:img12},
            {title: "المجلس القومي لشئون الإعاقة", img:img13},
            {title: "المجلس القومي لحقوق الانسان", img:img14},
            {title: "المجلس القومي للامومة والطفولة", img:img15},
            {title: "متحف جاير اندرسون", img:img16},
            {title: "إدارة الفنون التشكيلية بدار الاوبرا", img:img17},
            {title: "المتحف المصري", img:img18},
            {title: "المركز القومي للبحوث", img:img19},
            

         ]}
         />



        </>
    )
}

export default Partners;