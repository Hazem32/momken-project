import { Link } from "react-router-dom";

type CardItem = {
  id?: string; 
  image?: string;
  title: string;
  subtitle: string;
  CardTitle?: string;
  button?: string;
  fullContent?: string;
};

type ActCardProps = {
  SectionTitle: string;
  SectionSubtitle: string;
  button?: string;
  items: CardItem[];
};

export default function ActCard({ SectionTitle, SectionSubtitle, items }: ActCardProps) {

  return (
    <div dir="rtl" className="w-full flex justify-center">
      <div className="w-[70%]">
        <div className="text-center mx-auto mt-10 w-[55%]">
          <h1 className="text-amber-500 text-[40px]">{SectionTitle}</h1>
          <p className="text-[#777777] text-[17px]">{SectionSubtitle}</p>
          
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 mt-10 items-stretch">
          {items.map((item, index) => (
            <div key={index} className="flex flex-col bg-[#f3f6ff] h-full">
              {item.image && <img src={item.image} className="w-full" />}
              <div className="pr-5 mr-5 mt-10 mb-10 relative">
                <div className="absolute top-1.5 right-0 h-[calc(100%-5px)] w-px bg-black/15"></div>
                <div className="absolute top-1/2 -translate-y-1/2 right-[-1px] h-10 w-[3px] bg-[#FDBE33]"></div>
                <h3 className="text-[22px] text-blue-950 font-bold pb-2">{item.title}</h3>
                <p className="text-[#777777] text-[17px] whitespace-pre-line">{item.subtitle}</p>

                {index < 2 && item.button && item.id && (
                  <div className="mt-4">
                    <button
                      className="relative group px-6 py-2 border-2 border-amber-400 text-[#777777] bg-transparent overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
                      <div className="absolute bottom-0 left-0 w-full h-full bg-amber-400 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
                      <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
                      <div className="absolute top-0 right-0 w-full h-full bg-amber-400 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
                      <Link to= {`/details/${item.id}`} className="relative z-10 group-hover:text-black transition-colors duration-300">
                        {item.button}
                      </Link>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
