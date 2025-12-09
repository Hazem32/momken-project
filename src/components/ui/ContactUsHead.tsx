type ContactUsItem = {
  title: string;
  subtitle: string;
};

type ContactUsHeadProps = {
  sectionTitle: string;
  sectionSubtitle: string;
  items: ContactUsItem[];
};

export default function ContactUsHead({
  items,
  sectionTitle,
  sectionSubtitle,
}: ContactUsHeadProps) {
  return (
    <div dir="rtl" className="flex justify-center my-10">
      <div className="w-[80%]">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h1 className="text-amber-500 text-[40px] ">{sectionTitle}</h1>
          <h3 className="text-blue-950 text-[22px] font-bold">{sectionSubtitle}</h3>
        </div>

        {/* Boxes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-[#f3f6ff] text-right p-8 "
            >
              <h3 className="text-blue-950 text-[20px] font-bold mb-2">{item.title}</h3>
              <p className="text-[#555] text-[16px] leading-relaxed whitespace-pre-line">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
