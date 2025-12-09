import Header from "../components/ui/Header"
import AboutBgImg from "@/assets/images/Momken-img-home.jpg"
import ContactUsHead from "../components/ui/ContactUsHead";
import ContactUsForm from "../components/ui/ContactUsForm";



function ContactUs(){
    return(
        <>
        <Header 
        title={" إتصل بنا "}
        subtitle={"الرئيسية"}
        subtitle2={" إتصل بنا "}
        bgImage={AboutBgImg}
        />

        <ContactUsHead
        sectionTitle="تواصل معنا"
        sectionSubtitle="لأي إستفسار"
        items={[
            {title:"العنوان", subtitle:"11 شارع سليم حماد من شارع الرحمة -بين السرايات –الدقي"},
            {
            title: "التليفون",
            subtitle: `(أرضى) 0020237495982
            (واتس آب فقط) 00201555377456
            (محمول + واتساب) 00201555256016`,
            },
            {title:"الإيميل", subtitle:"info@momkenpwd.org"},
        ]}
        />


        <ContactUsForm/>


        </>
    )
}

export default ContactUs;