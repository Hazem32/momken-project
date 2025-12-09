import { useState, useEffect, useRef } from "react";
import Logo from "../../assets/images/Momken.png";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuHeight, setMenuHeight] = useState(0);
  const [activeTab, setActiveTab] = useState<string>("home");
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 1);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuRef.current) setMenuHeight(menuRef.current.scrollHeight);
  }, [mobileOpen, openDropdown]);

  useEffect(() => {
    if (location.pathname.includes("about")) setActiveTab("about");
    else if (location.pathname.includes("News")) setActiveTab("news");
    else if (location.pathname.includes("Partners") || location.pathname.includes("Protocols"))
      setActiveTab("partners");
    else if (location.pathname.includes("Activities") || location.pathname.includes("Achievements"))
      setActiveTab("activities");
    else if (location.pathname.includes("Donation") || location.pathname.includes("volunteer"))
      setActiveTab("donation");
    else if (location.pathname.includes("ContactUs")) setActiveTab("contact");
    else setActiveTab("home");
  }, [location.pathname]);

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <nav dir="rtl" className="w-full z-50 relative">
      <div className="hidden md:block">
        <div
          className={`w-full transition-all duration-500 border-b ${
            isScrolled
              ? "fixed top-0 bg-white"
              : "absolute top-9 bg-transparent border-white/30"
          }`}
        >
          <div className="container mx-auto flex items-center px-6 py-3 mr-10">
            <a href="/" className="flex items-center">
              <img src={Logo} alt="Logo" className="h-24 object-contain" />
            </a>
            <ul
              className={`flex gap-4 font-medium pr-6 transition-all duration-500 ${
                isScrolled ? "text-gray-400 gap-4" : "text-white gap-8"
              }`}
            >
              <li>
                <Link
                  to="/"
                  onClick={() => setActiveTab("home")}
                  className={`hover:text-yellow-500 ${
                    activeTab === "home" ? "text-yellow-500 font-semibold" : ""
                  }`}
                >
                  الصفحة الرئيسية
                </Link>
              </li>

              <li className="relative group">
                <a
                  onClick={() => setActiveTab("about")}
                  className={`cursor-pointer flex items-center hover:text-yellow-500 ${
                    activeTab === "about" ? "text-yellow-500 font-semibold" : ""
                  }`}
                >
                  عن المؤسسة ▾
                </a>
                <div className="absolute hidden group-hover:block bg-white min-w-max text-gray-800">
                  <Link to="/about" onClick={() => setActiveTab("about")} className="block px-4 py-2 hover:bg-gray-100">
                    عن المؤسسة
                  </Link>
                  <Link to="/Posts"  className="block px-4 py-2 hover:bg-gray-100">
                    المشاركات
                  </Link>
                  <Link to="/Board" className="block px-4 py-2 hover:bg-gray-100">
                    مجلس الأمناء
                  </Link>
                  <Link to="/Library" className="block px-4 py-2 hover:bg-gray-100">
                    المكتبة
                  </Link>
                </div>
              </li>

              <li>
                <Link
                  to="/News"
                  onClick={() => setActiveTab("news")}
                  className={`hover:text-yellow-500 ${
                    activeTab === "news" ? "text-yellow-500 font-semibold" : ""
                  }`}
                >
                  الأخبار
                </Link>
              </li>

              <li className="relative group">
                <a
                  onClick={() => setActiveTab("partners")}
                  className={`cursor-pointer flex items-center hover:text-yellow-500 ${
                    activeTab === "partners" ? "text-yellow-500 font-semibold" : ""
                  }`}
                >
                  الجمعيات الشريكة ▾
                </a>
                <div className="absolute hidden group-hover:block bg-white min-w-max text-gray-800">
                  <Link to="/Partners" className="block px-4 py-2 hover:bg-gray-100">
                    الجمعيات الشريكة
                  </Link>
                  <Link to="/Protocols" className="block px-4 py-2 hover:bg-gray-100">
                    البروتوكولات
                  </Link>
                </div>
              </li>

              <li className="relative group">
                <a
                  onClick={() => setActiveTab("activities")}
                  className={`cursor-pointer flex items-center hover:text-yellow-500 ${
                    activeTab === "activities" ? "text-yellow-500 font-semibold" : ""
                  }`}
                >
                  الأنشطة و الفعاليات ▾
                </a>
                <div className="absolute hidden group-hover:block bg-white min-w-max text-gray-800">
                  <Link to="/Activities" className="block px-4 py-2 hover:bg-gray-100">
                    الأنشطة و الفعاليات
                  </Link>
                  <Link to="/Achievements" className="block px-4 py-2 hover:bg-gray-100">
                    الإنجازات
                  </Link>
                </div>
              </li>

              <li className="relative group">
                <a
                  onClick={() => setActiveTab("donation")}
                  className={`cursor-pointer flex items-center hover:text-yellow-500 ${
                    activeTab === "donation" ? "text-yellow-500 font-semibold" : ""
                  }`}
                >
                  قنوات التبرع ▾
                </a>
                <div className="absolute hidden group-hover:block bg-white min-w-max text-gray-800">
                  <Link to="/Donation" className="block px-4 py-2 hover:bg-gray-100">
                    قنوات التبرع
                  </Link>
                  <a href="/volunteer" className="block px-4 py-2 hover:bg-gray-100">
                    التطوع
                  </a>
                </div>
              </li>

              <li>
                <Link
                  to="/ContactUs"
                  onClick={() => setActiveTab("contact")}
                  className={`hover:text-yellow-500 ${
                    activeTab === "contact" ? "text-yellow-500 font-semibold" : ""
                  }`}
                >
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className={`md:hidden w-full fixed top-0 left-0 right-0 z-50`}>
        <div className="flex items-center justify-between px-4 py-3 bg-[#20212b]">
          <a href="/" className="flex items-center">
            <img src={Logo} alt="Logo" className="h-16 object-contain" />
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white text-3xl focus:outline-none"
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <div
          className="overflow-hidden transition-[max-height] duration-300 bg-[#20212b]"
          style={{ maxHeight: mobileOpen ? `${menuHeight}px` : "0px" }}
          ref={menuRef}
        >
          <div className="flex flex-col gap-1 px-4 pt-2">
            <Link to="/" className="text-white py-2 border-b border-white/30">الصفحة الرئيسية</Link>

            <div className="flex flex-col">
              <button
                onClick={() => toggleDropdown("about")}
                className="text-white py-2 border-b border-white/30 text-right w-full"
              >
                عن المؤسسة ▾
              </button>
              {openDropdown === "about" && (
                <div className="flex flex-col bg-white text-gray-800 pl-4">
                  <Link to="/about" className="py-1 hover:bg-gray-100">عن المؤسسة</Link>
                  <Link to="/Posts" className="py-1 hover:bg-gray-100">المشاركات</Link>
                  <Link to="/Board" className="py-1 hover:bg-gray-100">مجلس الأمناء</Link>
                  <Link to="/Library" className="py-1 hover:bg-gray-100">المكتبة</Link>
                </div>
              )}
            </div>

            <Link to="/News" className="text-white py-2 border-b border-white/30">الأخبار</Link>

            <div className="flex flex-col">
              <button
                onClick={() => toggleDropdown("partners")}
                className="text-white py-2 border-b border-white/30 text-right w-full"
              >
                الجمعيات الشريكة ▾
              </button>
              {openDropdown === "partners" && (
                <div className="flex flex-col bg-white text-gray-800 pl-4">
                  <Link to="/Partners" className="py-1 hover:bg-gray-100">الجمعيات الشريكة</Link>
                  <Link to="/Protocols" className="py-1 hover:bg-gray-100">البروتوكولات</Link>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <button
                onClick={() => toggleDropdown("activities")}
                className="text-white py-2 border-b border-white/30 text-right w-full"
              >
                الأنشطة و الفعاليات ▾
              </button>
              {openDropdown === "activities" && (
                <div className="flex flex-col bg-white text-gray-800 pl-4">
                  <Link to="/Activities" className="py-1 hover:bg-gray-100">الأنشطة و الفعاليات</Link>
                  <Link to="/Achievements" className="py-1 hover:bg-gray-100">الإنجازات</Link>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              <button
                onClick={() => toggleDropdown("donation")}
                className="text-white py-2 border-b border-white/30 text-right w-full"
              >
                قنوات التبرع ▾
              </button>
              {openDropdown === "donation" && (
                <div className="flex flex-col bg-white text-gray-800 pl-4">
                  <Link to="/Donation" className="py-1 hover:bg-gray-100">قنوات التبرع</Link>
                  <Link to="/volunteer" className="py-1 hover:bg-gray-100">التطوع</Link>
                </div>
              )}
            </div>

            <Link to="/ContactUs" className="text-white py-2 border-b border-white/30">تواصل معنا</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
