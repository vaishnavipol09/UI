const StrategySection = () => {
  return (
    <section className="w-full bg-[#f0eded] py-24">

      <div className="max-w-[1100px] mx-auto px-6">

        {/* Heading */}
        <div className="text-center">

          <h2 className="text-[40px] leading-[1.3] font-bold text-[#2b2b2b] max-w-[700px] mx-auto">
            Our business strategy has helped many businesses across the globe
          </h2>

          <p className="mt-5 text-[13px] leading-7 text-[#7c7c7c] max-w-[760px] mx-auto">
            Lorem ipsum dolor sit amet consectetur. Elementum nisl duis tortor sed.
            Suspendisse lobortis vitae quis vehicula pellentesque sit id
          </p>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 border-y border-[#dddddd]">

          {/* Item */}
          <div className="py-6 text-center border-r border-[#dddddd]">
            <h4 className="text-[14px] font-semibold text-[#2b2b2b]">
              Clients
            </h4>

            <p className="mt-2 text-[18px] font-medium text-[#666]">
              12K
            </p>
          </div>

          {/* Item */}
          <div className="py-6 text-center border-r border-[#dddddd]">
            <h4 className="text-[14px] font-semibold text-[#2b2b2b]">
              Annual growth
            </h4>

            <p className="mt-2 text-[18px] font-medium text-[#666]">
              85%
            </p>
          </div>

          {/* Item */}
          <div className="py-6 text-center border-r border-[#dddddd]">
            <h4 className="text-[14px] font-semibold text-[#2b2b2b]">
              No of projects
            </h4>

            <p className="mt-2 text-[18px] font-medium text-[#666]">
              8k
            </p>
          </div>

          {/* Item */}
          <div className="py-6 text-center">
            <h4 className="text-[14px] font-semibold text-[#2b2b2b]">
              Positive ratings
            </h4>

            <p className="mt-2 text-[18px] font-medium text-[#666]">
              80%
            </p>
          </div>
        </div>

        {/* Image Placeholder */}
        <div className="mt-10">

          <div className="relative w-full h-[520px] bg-[#dddddd] border border-[#c8c8c8] overflow-hidden">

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

      </div>
    </section>
  );
};

export default StrategySection;