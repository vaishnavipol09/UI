const HeroSection = () => {
  return (
    <section className="w-full bg-[#f3f3f3]">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 h-[520px] bg-[#f0eded] ">
        
        {/* LEFT SIDE */}
        <div className="flex items-center ">
          
          <div className="pl-[68px]">

            <h1 className="text-[40px] leading-[1.15] font-bold text-[#222] max-w-[260px]">
              Great design is invisible
            </h1>

            <p className="mt-5 text-[14px] text-[#7a7a7a]">
              Lorem ipsum dolar sit amet consteteur
            </p>

            <button className="mt-6 w-[82px] h-[42px] bg-black text-white text-[13px] font-semibold">
              Button
            </button>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative bg-[#dddddd] border border-[#c7c7c7] overflow-hidden">

          {/* Line 1 */}
          <svg
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="0"
              x2="100%"
              y2="100%"
              stroke="#b8b8b8"
              strokeWidth="1"
            />
          </svg>

          {/* Line 2 */}
          <svg
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
          >
            <line
              x1="100%"
              y1="0"
              x2="0"
              y2="100%"
              stroke="#b8b8b8"
              strokeWidth="1"
            />
          </svg>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;