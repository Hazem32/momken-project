import Header from "../components/ui/Header";
import AboutBgImg from "@/assets/images/Momken-img-home.jpg"
import ValuesSection from "../components/ui/ValuesSection";


function Posts() {
    return(
        <>
        
<Header 
title={" المشاركات"}
subtitle={"الرئيسية"}
subtitle2={"المشاركات"}
bgImage={AboutBgImg}
/>
        <ValuesSection
         title="المشاركات"
         subtitle="تقوم مؤسسة ممكن بمشاركة ذوي الاعاقة واسرهم العديد من الانشطة والفاعليات ومنها"
         commitmentText=""
         titleColor="#ff9800"
         items={[
            { title: "ورشة على مهارات الخياطة وعمل الباترون " },
            { title: "ورشة المكرمية ",  },
            { title: "ورشة عمل على أشغال الابرة ",  },
            { title: "مشروع الخضار (التنظيف_ التغليف والتعبئة_ التفريز) ", },
            { title: "تدريب تعديل السلوك لاولياء الامور ",  },
            { title: "توزيع شنط رمضان ",  },
            { title: "التعاون مع بنك الطعام ",  },
            { title: "مساعدات مالية ",  },
            { title: "تجهيز العرائس ",  },
            { title: "ملابس العيد ",  },
            { title: "شنط افطار ",  },
         ]}
        
        />
        
        
        
        
        
        </>
    )
}

export default Posts;