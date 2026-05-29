const TrustSection = () => {
  return (
    <section className="w-full bg-[#f3f3f3] py-24">
      
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[42px] font-bold text-[#2b2b2b]">
            Why our clients trust us
          </h2>

          <p className="max-w-[760px] mx-auto mt-5 text-[13px] leading-7 text-[#8a8a8a]">
            Lorem ipsum dolor sit amet consectetur. Elementum nisl duis tortor sed.
            Suspendisse lobortis vitae quis vehicula pellentesque sit id. Urna posuere
            consequat velit vulputate faucibus pretium arcu accumsan sit.
            Vel venenatis sapien.
          </p>
        </div>

        {/* Content */}
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT IMAGES */}
          <div className="flex justify-center">
            
            <div className="flex gap-4">

              {/* Left Images */}
              <div className="flex flex-col gap-4">

                {/* Large Box */}
                <div className="relative w-[220px] h-[220px] bg-[#dddddd] border border-[#c4c4c4] overflow-hidden">
                  
                  <svg className="absolute inset-0 w-full h-full">
                    <line
                      x1="0"
                      y1="0"
                      x2="100%"
                      y2="100%"
                      stroke="#b5b5b5"
                      strokeWidth="1"
                    />
                  </svg>

                  <svg className="absolute inset-0 w-full h-full">
                    <line
                      x1="100%"
                      y1="0"
                      x2="0"
                      y2="100%"
                      stroke="#b5b5b5"
                      strokeWidth="1"
                    />
                  </svg>
                </div>

                {/* Bottom Box */}
                <div className="relative w-[180px] h-[140px] ml-12 bg-[#dddddd] border border-[#c4c4c4] overflow-hidden">
                  
                  <svg className="absolute inset-0 w-full h-full">
                    <line
                      x1="0"
                      y1="0"
                      x2="100%"
                      y2="100%"
                      stroke="#b5b5b5"
                      strokeWidth="1"
                    />
                  </svg>

                  <svg className="absolute inset-0 w-full h-full">
                    <line
                      x1="100%"
                      y1="0"
                      x2="0"
                      y2="100%"
                      stroke="#b5b5b5"
                      strokeWidth="1"
                    />
                  </svg>
                </div>

              </div>

              {/* Small Right Box */}
              <div className="pt-6">
                <div className="relative w-[110px] h-[150px] bg-[#dddddd] border border-[#c4c4c4] overflow-hidden">

                  <svg className="absolute inset-0 w-full h-full">
                    <line
                      x1="0"
                      y1="0"
                      x2="100%"
                      y2="100%"
                      stroke="#b5b5b5"
                      strokeWidth="1"
                    />
                  </svg>

                  <svg className="absolute inset-0 w-full h-full">
                    <line
                      x1="100%"
                      y1="0"
                      x2="0"
                      y2="100%"
                      stroke="#b5b5b5"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div>

            {/* Item */}
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex gap-4 mb-8">

                {/* Icon */}
                <div className="mt-1">
                  <div className="w-5 h-5 rounded-full border border-[#7d9d95] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#7d9d95]"></div>
                  </div>
                </div>

                {/* Text */}
                <div>
                  <h4 className="text-[22px] font-semibold text-[#555] leading-8">
                    Lorem ipsum dolor sit amet consectetur.
                  </h4>

                  <p className="mt-1 text-[18px] text-[#7a7a7a]">
                    Elementum nisl duis tortor sed.
                  </p>
                </div>

              </div>
            ))}

            {/* Button */}
            <button className="mt-4 w-[120px] h-[48px] bg-black text-white text-[14px] font-semibold">
              Button
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustSection;