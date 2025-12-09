

type Goal = {
  image: string;
  title: string;
  description: string;
};

type GoalsProps = {
  goals: Goal[];
};

const Goals = ({ goals }: GoalsProps) => {
  return (
    <div dir="rtl" className="flex justify-center px-4 sm:px-0">
      <div className="w-full sm:w-[80%] mx-auto">

        <h1 className="text-center text-[28px] sm:text-[40px] text-amber-500 font-semibold mb-8 sm:mb-12">
          اهدافنا
        </h1>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 pr-0 sm:pr-10">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="relative flex items-start text-right bg-white p-2 sm:p-4"
            >
     
              <img
                src={goal.image}
                className="w-[50px] h-[50px] sm:w-[60px] sm:h-[60px]"
              />

              <div className="absolute border-l border-gray-300 h-[90px] sm:h-[110px] right-16 sm:right-20 top-1 sm:top-2"></div>
              <div className="absolute border-l-4 border-amber-400 h-[35px] sm:h-[40px] right-[3.9rem] sm:right-[5rem] top-8 sm:top-10"></div>

   
              <div className="text-right pr-4 sm:pr-10 flex flex-col">
                <h3 className="text-[18px] sm:text-[22px] text-blue-950 font-bold">
                  {goal.title}
                </h3>
                <p className="text-[14px] sm:text-[16px] text-gray-500">
                  {goal.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pr-0 sm:pr-20 pt-10 sm:pt-20 pb-10">
          <button className="relative group px-3 py-2 sm:px-6 sm:py-3 text-sm sm:text-lg border-2 border-amber-400 text-gray-500 bg-transparent overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
            <div className="absolute bottom-0 left-0 w-full h-full bg-amber-400 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-400"></div>
            <div className="absolute top-0 left-0 w-full h-full bg-amber-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
            <div className="absolute top-0 right-0 w-full h-full bg-amber-400 origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-400"></div>
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">
              اضغط لمشاهدة المزيد
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Goals;

