type CardItem = {
  img: string;
  title: string;
  subtitle: string;
};

type LibraryCardProps = {
  items: CardItem[];
};

export default function LibraryCard({ items }: LibraryCardProps) {
  return (
    <div className="flex justify-center">
    <div
      dir="rtl"
      className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 justify-items-center py-10 w-[80%]"
    >
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-white  overflow-hidden flex flex-col justify-between items-center sm:w-[90%]"
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-[300px] object-cover transition-transform duration-300 hover:scale-110"
          />

          <div className="py-4 text-right w-full">
            <h3 className="text-blue-950 text-[20px] font-bold mb-2">
              {item.title}
            </h3>
            <p className="text-[#777777] text-[16px] mb-6">{item.subtitle}</p>

           

          </div>
            <button className="bg-amber-400 hover:text-white text-black font-medium py-2 px-6 w-full transition">
              إقرأ المزيد
            </button>
        </div>
      ))}
    </div>
    </div>
  );
}
