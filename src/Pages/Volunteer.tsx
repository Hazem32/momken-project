import Header from "../components/ui/Header"
import AboutBgImg from "@/assets/images/Momken-img-home.jpg"
import Volunteering from "../components/ui/Volunteering";

function volunteer(){
    return(
        <>
        <Header 
            title={" التطوع"}
            subtitle={"الرئيسية"}
            subtitle2={"التطوع"}
            bgImage={AboutBgImg}
        />

        <Volunteering/>
        

        </>
    )
}

export default volunteer;