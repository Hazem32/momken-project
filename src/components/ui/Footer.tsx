import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoMdArrowDropleft } from "react-icons/io";


const Footer = () => {
  return (
    <footer
      dir="rtl"
      className="bg-[#20212B] text-[#777777] font-[500] font-['Cairo',sans-serif] text-right pt-[90px] relative w-full"
    >
      
      <div className="w-[80%] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      
          <div>
            <h2 className="text-amber-400 text-xl mb-4">المقر الرئيسي</h2>
            <p className="flex items-center  gap-2 mb-2 text-white">
              <i className="fa fa-map-marker-alt text-yellow-500"></i>
              11 شارع سليم حماد من شارع الرحمة - بين السرايات – الدقي
            </p>
            <p className="flex items-center gap-2 mb-2 text-white">
              <i className="fa fa-phone-alt text-yellow-500 "></i>
              00201555256016 | 0020237495982
            </p>
            <p className="flex items-center gap-2 text-white">
              <i className="fa fa-envelope text-yellow-500"></i>
              info@momkenpwd.org
            </p>

            <div className="flex gap-3 mt-4">
              <a className="w-9 h-9 flex items-center justify-center border border-yellow-500 hover:bg-yellow-500 hover:text-white transition">
                <FaFacebookF />
              </a>
              <a className="w-9 h-9 flex items-center justify-center border border-yellow-500 hover:bg-yellow-500 hover:text-white transition">
                <FaWhatsapp />
              </a>
            </div>
          </div>

          
          <div>
            <h2 className="text-amber-400 text-xl mb-4">معلومات عامة</h2>
            <ul className="space-y-2 text-white ">
              <li className="flex items-center gap-1 hover:text-amber-400 transition"><IoMdArrowDropleft /><Link to="/about" className="" >عن المؤسسة</Link></li>
              <li className="flex items-center gap-1 hover:text-amber-400 transition"><IoMdArrowDropleft /><Link to="/News" className="hover:text-amber-400 transition" >الأخبار</Link></li>
              <li className="flex items-center gap-1 hover:text-amber-400 transition"><IoMdArrowDropleft /><Link to="/Partners" className="hover:text-amber-400 transition" >الجمعيات الشريكة</Link></li>
              <li className="flex items-center gap-1 hover:text-amber-400 transition"><IoMdArrowDropleft /><Link to="/Activities" className="hover:text-amber-400 transition" >الأنشطة و الفعاليات</Link></li>
            </ul>
          </div>

        
          <div>
            <h2 className="text-amber-400 text-xl mb-4">تواصل معنا</h2>
            <ul className="space-y-2 text-white">
              <li className="flex items-center gap-1 hover:text-amber-400 transition"><IoMdArrowDropleft /><Link to="/ContactUS" className="hover:text-amber-400 transition" >إتصل بنا</Link></li>
              <li className="flex items-center gap-1 hover:text-amber-400 transition"><IoMdArrowDropleft /><Link to="/Donation" className="hover:text-amber-400 transition" >قنوات التبرع</Link></li>
              <li className="flex items-center gap-1 hover:text-amber-400 transition"><IoMdArrowDropleft /><Link to="/volunteer" className="hover:text-amber-400 transition" >التطوع</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-12">
        <div className="w-[80%] mx-auto py-4 flex flex-col md:flex-row items-center justify-center text-sm gap-2 md:gap-4">
          <p className="hover:text-yellow-500 cursor-pointer">
            © مؤسسة ممكن للأشخاص ذوي الإعاقة, جميع الحقوق محفوظة.
          </p>
          <p>
            Designed By{" "}
            <a href="https://bedab.com" className="text-white hover:text-yellow-500">
              bedab software
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
