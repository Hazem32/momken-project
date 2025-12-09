type CardItem = {
    image?: string;
    title: string;
    subtitle: string;
    CardTitle?: string;
};

type Act1CardProps = {
    items: CardItem[];
};

export default function Act1Card({  items}: Act1CardProps){
    return(
        <>

        <div dir="rtl" className="w-full flex justify-center">
            <div className="w-[70%] ">

                <div className="flex-row">
                <div className="w-full grid grid-cols-1 mb-10 mt-10 items-stretch">
                    {items.map((item, index) => (
                        <div key={index} className="flex flex-col">
                            <h3 className="text-amber-500 text-[40px] mb-5 mt-5">{item.CardTitle}</h3>
                            <div className="bg-[#f3f6ff] h-full">
                            {item.image ? <img src={item.image} className="w-[50%]" /> :null}
                            <div className="pr-5 mr-5 mt-10 mb-10">
                            <h3 className="text-[22px] text-blue-950 font-bold pb-2">{item.title}</h3>
                            <p className="text-[#777777] text-[17px] whitespace-pre-line">{item.subtitle}</p>
                            </div>
                            </div>
                        </div>
                    ))}
                </div>
                </div>
            </div>
        </div>

        </>
    )
}