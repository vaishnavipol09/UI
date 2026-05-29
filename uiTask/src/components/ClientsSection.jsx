const ClientsSection = () => {
  return (
    <section className="w-full bg-[#f3f3f3] py-24">

      <div className="max-w-[1200px] mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[42px] font-bold text-[#2b2b2b]">
            Our happy clients
          </h2>
        </div>

        {/* Testimonials */}
        <div className="mt-20 flex items-center justify-center gap-6">

          {/* Left Arrow */}
          <button className="w-10 h-10 rounded-full bg-[#e5e5e5] flex items-center justify-center text-[#777] hover:bg-[#d9d9d9] transition">
            ←
          </button>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Card 1 */}
            <div className="bg-[#efefef] p-8 max-w-[480px]">

              <p className="text-[14px] leading-7 text-[#7a7a7a]">
                Lorem ipsum dolor sit amet consectetur. Condimentum eget vitae
                fagi sed urna sit sagittis interdum a. Blandit mattis mattis
                lobortis ord. Facilisis dui sagittis tempor egestas pellentesque
                eu maecenas. Risus lectus nisl.
              </p>

              {/* User */}
              <div className="flex items-center gap-4 mt-8">

                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-[#cfcfcf] overflow-hidden flex items-center justify-center text-[#666] text-sm font-semibold">
                  JW
                </div>

                {/* Info */}
                <div>
                  <h4 className="text-[16px] font-semibold text-[#2b2b2b]">
                    Jacqueline Wright
                  </h4>

                  <p className="text-[13px] text-[#8a8a8a]">
                    Customer
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#efefef] p-8 max-w-[480px]">

              <p className="text-[14px] leading-7 text-[#7a7a7a]">
                Lorem ipsum dolor sit amet consectetur. Condimentum eget vitae
                fagi sed urna sit sagittis interdum a. Blandit mattis mattis
                lobortis ord. Facilisis dui sagittis tempor egestas pellentesque
                eu maecenas. Risus lectus nisl.
              </p>

              {/* User */}
              <div className="flex items-center gap-4 mt-8">

                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-[#cfcfcf] overflow-hidden flex items-center justify-center text-[#666] text-sm font-semibold">
                  JW
                </div>

                {/* Info */}
                <div>
                  <h4 className="text-[16px] font-semibold text-[#2b2b2b]">
                    Jacqueline Wright
                  </h4>

                  <p className="text-[13px] text-[#8a8a8a]">
                    Customer
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Arrow */}
          <button className="w-10 h-10 rounded-full bg-[#e5e5e5] flex items-center justify-center text-[#777] hover:bg-[#d9d9d9] transition">
            →
          </button>

        </div>
      </div>
    </section>
  );
};

export default ClientsSection;