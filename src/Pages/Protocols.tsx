import Header from "../components/ui/Header"
import AboutBgImg from "@/assets/images/Momken-img-home.jpg"
import Hall from "../components/ui/Hall";
import img1 from "@/assets/images/HandiCap-International.png"
import img2 from "@/assets/images/Gamyet-Zahret-October.png"
import img3 from "@/assets/images/Nahdet-Abnaa-BolakDkror.png"



function Protocols(){
    return(
        <>
        <Header 
            title={" البروتكولات"}
            subtitle={"الرئيسية"}
            subtitle2={"البروتكولات"}
            bgImage={AboutBgImg}
        />

        <Hall
            SectionTitle="بروتوكولات"
            title="الهدف من البروتوكول"
            title2="فوائد البروتوكول"
            items = {[
                {
                    img: img1 ,
                    name:"مؤسسة الهانديكاب انترناشيونال ",
                    role:"تدريب على البناء المؤسسي",
                    description:"الاتفاقيات التي تمت مع شركات أو مؤسسات أخرى",
                },
                                {
                    img: img2 ,
                    name:"جمعية زهرة أكتوبر",
                    role:"التعاون المشترك في المجال الانساني والثقافي وتبادل الخبرات ونشر الوعي واقامة المؤتمرات والاحتفالات والندوات والرحلات والمعارض حيث ان الجمعية الشريكة تعمل مع غير ذوي الاعاقة فان الفرص متاحة لدمج الاولاد من ذوي الاعاقة مع اقرانهم في نفس الانشطة.",
                    description:"اكتساب مهارات جديدة بالتعرف ونبادل الخبرات المختلفه لكل من المؤسسة والجمعية مما يعود بالنفع على كل منهما",
                },
                                {
                    img: img3 ,
                    name:" جمعية نهضة ابناء بولاق الدكرور",
                    role:"التعاون المشترك في المجال الانساني والثقافي وتبادل الخبرات ونشر الوعي واقامة المؤتمرات والاحتفالات والندوات والرحلات والمعارض حيث ان الجمعية الشريكة تعمل مع غير ذوي الاعاقة فان الفرص متاحة لدمج الاولاد من ذوي الاعاقة مع اقرانهم في نفس الانشطة",
                    description:"اكتساب مهارات جديدة بالتعرف ونبادل الخبرات المختلفه لكل من المؤسسة والجمعية مما يعود بالنفع على كل منهما",
                },
            ]}
        />


        </>
    )
}

export default Protocols;