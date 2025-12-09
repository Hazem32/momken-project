import Header from "../components/ui/Header"
import AboutBgImg from "@/assets/images/Momken-img-home.jpg"
import ValuesSection from "../components/ui/ValuesSection";
import img1 from "@/assets/images/Banque_Misr.svg.png"
import img2 from "@/assets/images/we-cash.png"
import img3 from "@/assets/images/Instapay.png"
import img4 from "@/assets/images/whatsapp.png"
import DonationWays from "../components/ui/DonationWays";

function Donation(){
    return(
        <>
        <Header 
            title={" قنوات التبرع "}
            subtitle={"الرئيسية"}
            subtitle2={" قنوات التبرع"}
            bgImage={AboutBgImg}
        />

        <ValuesSection
            title="قنوات التبرع"
            subtitle="ساهم بتبرعك في توفير كرتونة رمضان، العمليات الجراحية العاجلة، توفير العلاج الشهري، توفير الكراسي المتحركة الكهربائية والأجهزة التعويضية، وسد ديون الغارمين والغارمات نحن بحاجة إلى مساعدتك ، بصفتنا مؤسسة غير ربحية، نعتمد على التبرعات لتنفيذ مهمتنا وتمكين الأشخاص ذوي الإعاقة وأسرهم لدينا."
            commitmentText=""
            titleColor="#ff9800"
            items={[
                {title:"بنك مصر", img: img1, subtitle2:"التبرع على حساب رقم:4670001000001826"},
                {title:"وي كاش ", img: img2, subtitle2:"التبرع     على    حساب    رقم 01555377456 "},
                {title:" أنستا باي / بنك مصر", img: img3, subtitle2:"التبرع على حساب رقم 4670001000001826"},
                {title:" رقم الواتس اب للتواصل", img: img4, subtitle2:"01555256016 | 01555377456"},
            ]}
        />

        <DonationWays
        items ={[
            {title:"أنواع التبرعات التي تقبلها المؤسسة", subtitle1:"مالية (نقدا_شيكات_ تحويلات الكترونية)", subtitle2:"مواد غذائية", subtitle3:"ملابس (جديدة ومستعملة)"},
            {title:"مواعيد العمل", subtitle1:"من السبت إلى الخميس من الساعه التاسعه صباحاً إلى الثالثة ظهراً"},
            {title:"ملحوظة", subtitle1:"عند التبرع عند الأنستا باي يجب إرسال رسالة SMS / Whatsapp بالاسم الرباعي للشركة لإستخراج الإيصال"},
        ]}
        />
        </>
    )
}

export default Donation;