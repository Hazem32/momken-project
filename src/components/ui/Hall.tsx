type HallItem = {
  img: string;
  name: string;
  role: string;
  description: string;
};

type HallProps = {
  items: HallItem[];
  title: string;
  title2: string;
  SectionTitle: string;
};

export default function Hall({ items, title, title2, SectionTitle }: HallProps) {
  return (
    <>
    <h1 className="text-amber-500 text-center mt-10 text-[40px]">{SectionTitle}</h1>
    <div dir="rtl" className="flex flex-col gap-10 mt-10">
      {items.map((item, index) => (
        <div
          key={index}
          className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 w-[80%]  pb-10 mx-auto"
        >
            <div className="lg:w-[25%] flex justify-center lg:justify-end ">
            <img
              src={item.img}
              alt={item.name}
              className=" object-cover border-l pl-10"
            />
          </div>
          <div className="lg:w-[80%] text-right text-[#777777] leading-relaxed ">
            <h3 className="text-[22px] font-bold text-blue-950 mb-2">
              {item.name}
            </h3>
            <p className="text-amber-500 font-semibold text-[18px] ">
              {title}
            </p>
            <p className="text-[#777777]  text-[16px] mb-2 ">
              {item.role}
            </p>
            <p className="text-amber-500 font-semibold text-[18px]">{title2} </p>
            <p className="text-[#777777] text-[16px] text-justify w-[90%]">
              {item.description}
            </p>
          </div>


        </div>
      ))}
    </div>
    </>
  );
}


