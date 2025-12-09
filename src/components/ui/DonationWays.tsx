type DonationItems = {
    title: string;
    subtitle1?: string;
    subtitle2?: string;
    subtitle3?: string;
}

type DonationWaysProp = {
    items: DonationItems[];
}

export default function DonationWays({items}: DonationWaysProp){
    return(
        <>
        <div dir="rtl" className="w-full mt-10 mb-10">
            {items.map((items, index) => (
                <div key={index} className="flex flex-col pr-10 pb-5">
                    <h3 className="text-[28px] text-blue-950">{items.title}</h3>
                    <p className="text-[#777777] text-[17px]">{items.subtitle1}</p>
                    <p className="text-[#777777] text-[17px]">{items.subtitle2}</p>
                    <p className="text-[#777777] text-[17px]">{items.subtitle3}</p>
                </div>
            ))}
        </div>
        </>
    )
}