const PartnersSection = () => {
  return (
    <section className="w-full bg-[#f3f3f3] py-24">

      <div className="max-w-[1100px] mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[42px] font-bold text-[#2b2b2b]">
            Our Partners
          </h2>
        </div>

        {/* Logos */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-20">

          {/* Logo 1 */}
          <div className="flex items-center gap-3 opacity-50">
            
            <div className="relative w-7 h-7">
              <div className="absolute left-0 top-0 w-4 h-7 bg-[#9c9c9c] rounded-l-full"></div>
              <div className="absolute right-0 top-0 w-4 h-7 border border-[#9c9c9c] rounded-r-full"></div>
            </div>

            <span className="text-[26px] font-semibold text-[#8b8b8b]">
              logoipsum
            </span>
          </div>

          {/* Logo 2 */}
          <div className="flex items-center gap-3 opacity-50">
            
            <div className="relative w-7 h-7">
              <div className="absolute left-0 top-0 w-4 h-7 bg-[#9c9c9c] rounded-l-full"></div>
              <div className="absolute right-0 top-0 w-4 h-7 border border-[#9c9c9c] rounded-r-full"></div>
            </div>

            <span className="text-[26px] font-semibold text-[#8b8b8b]">
              logoipsum
            </span>
          </div>

          {/* Logo 3 */}
          <div className="flex items-center gap-3 opacity-50">
            
            <div className="relative w-7 h-7">
              <div className="absolute left-0 top-0 w-4 h-7 bg-[#9c9c9c] rounded-l-full"></div>
              <div className="absolute right-0 top-0 w-4 h-7 border border-[#9c9c9c] rounded-r-full"></div>
            </div>

            <span className="text-[26px] font-semibold text-[#8b8b8b]">
              logoipsum
            </span>
          </div>

          {/* Logo 4 */}
          <div className="flex items-center gap-3 opacity-50">
            
            <div className="relative w-7 h-7">
              <div className="absolute left-0 top-0 w-4 h-7 bg-[#9c9c9c] rounded-l-full"></div>
              <div className="absolute right-0 top-0 w-4 h-7 border border-[#9c9c9c] rounded-r-full"></div>
            </div>

            <span className="text-[26px] font-semibold text-[#8b8b8b]">
              logoipsum
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PartnersSection;