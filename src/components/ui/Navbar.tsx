import { FaWhatsapp, FaFacebookF, FaPhoneAlt } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

type Props = {};

const Navbar = (props: Props) => {
  const flexBetween = "flex items-center justify-between";

  return (
    <nav>

      <div className={`${flexBetween} border-b border-white/30 text-white z-50 top-0 w-full fixed flex-wrap hidden sm:flex`}>
        {/* Left Icons */}
        <div className="flex flex-row pl-4 sm:pl-8 gap-1 sm:gap-0">
          <div className="group p-3 border-r border-white/30 hover:bg-amber-400">
            <FaWhatsapp className="text-amber-400 text-xl group-hover:text-white" />
          </div>
          <div className="group p-3 border-r border-white/30 hover:bg-amber-400">
            <FaFacebookF className="text-amber-400 text-xl group-hover:text-white" />
          </div>
        </div>

        {/* Right Info */}
        <div className="flex flex-col sm:flex-row pr-2 sm:pr-4 gap-2 sm:gap-0">
          <div className="border-l border-white/30 p-3 flex gap-2 justify-between items-center">
            <span className="text-sm sm:text-base break-all">info@momkenpwd.org</span>
            <IoMdMail className="text-amber-400 text-xl" />
          </div>
          <div className="p-3 flex gap-2 border-l border-white/30 justify-between items-center">
            <span className="text-sm sm:text-base break-all">01555256016 | 0020237495982</span>
            <FaPhoneAlt className="text-amber-400 text-xl" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
