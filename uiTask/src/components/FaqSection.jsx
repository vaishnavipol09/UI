const FaqSection = () => {
  return (
    <section className="w-full bg-[#f0eded] py-24">

  <div className="max-w-[1200px] mx-auto px-6">

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

      {/* LEFT */}
      <div className="flex justify-center">

        <div className="relative w-[360px] h-[360px] bg-[#dddddd] border border-[#c8c8c8] overflow-hidden">

          <svg className="absolute inset-0 w-full h-full">
            <line
              x1="0"
              y1="0"
              x2="100%"
              y2="100%"
              stroke="#b8b8b8"
              strokeWidth="1"
            />
          </svg>

          <svg className="absolute inset-0 w-full h-full">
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

      {/* RIGHT */}
      <div>

        <h2 className="text-[28px] font-bold text-[#2b2b2b]">
          Frequently asked questions
        </h2>

        <div className="mt-8 flex flex-col gap-4">

          {/* FAQ 1 */}
          <div className="bg-[#ffffff] p-5">

            <div className="flex items-start justify-between gap-4">

              <div>
                <h3 className="text-[15px] font-semibold text-[#2b2b2b]">
                  Lorem ipsum dolar sit amet consectetur
                </h3>

                <p className="mt-3 text-[13px] leading-7 text-[#7a7a7a]">
                  Lorem ipsum dolor sit amet consectetur. Pulvinar arcu mattis in at
                  sodales condimentum. Gravida arcu aliquet rutrum erat varius.
                </p>
              </div>

              <button className="text-[24px]">
                −
              </button>
            </div>
          </div>

          {/* FAQ 2 */}
          <div className="bg-[#ffffff] px-5 py-4 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-[#2b2b2b]">
              Lorem ipsum dolar sit amet consectetur
            </h3>

            <button className="text-[22px]">
              +
            </button>
          </div>

          {/* FAQ 3 */}
          <div className="bg-[#ffffff] px-5 py-4 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold text-[#2b2b2b]">
              Lorem ipsum dolar sit amet consectetur
            </h3>

            <button className="text-[22px]">
              +
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
</section>
  );
};

export default FaqSection;