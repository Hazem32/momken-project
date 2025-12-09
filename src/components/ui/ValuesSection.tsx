type ValueItem = {
  img?: string;
  title: string;
  subtitle2?: string;
};

type ValuesSectionProps = {
  title: string;
  subtitle: string;
  commitmentText: string;
  description?: string;
  items: ValueItem[];
  titleColor?: string; 
};

export default function ValuesSection({
  title,
  subtitle,
  commitmentText,
  items,
  description,
  titleColor = "#44a955", 
}: ValuesSectionProps) {
  return (
    <div dir="rtl" className="bg-white justify-items-center mb-10 mt-10">
      <div className="container justify-items-center w-[70%]">
        <div className="text-center  mx-auto mb-10">
          <h1
            className="text-center text-[40px] pt-2"
            style={{ color: titleColor }}
          >
            {title}
          </h1>
          <p className="text-[#777777] text-[17px] text-center">{subtitle}</p>
          <p className="text-blue-950 text-[20px] text-center w-[80%] mx-auto">
            {commitmentText}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5  mx-auto">
          {items.map((item, index) => (
            <div key={index} className="relative flex pt-5 ">

{ item.img ? <img src={item.img} className="w-[60px] h-[24px] ml-4" /> :null}             
 <div className="text-right flex flex-col border-r-2 pr-4">
                <h3 className="text-[22px] text-blue-950 font-bold w-60">
                  {item.title}
                </h3>
                <p className="text-[#777777] text-[17px] ">
                  {item.subtitle2}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <p className="text-[#777777] text-[17px] text-right whitespace-pre-line">{description}</p>
        </div>
      </div>
    </div>
  );
}

                                      

