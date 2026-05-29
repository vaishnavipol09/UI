const BlogSection = () => {
  return (
    <section className="w-full bg-[#f0eded] py-24">

      <div className="max-w-[1200px] mx-auto px-6">

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-[42px] font-bold text-[#2b2b2b]">
            Latest blog
          </h2>
        </div>

        {/* Blog Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {[1, 2, 3].map((item) => (
            <div key={item}>

              {/* Image */}
              <div className="relative w-full h-[220px] bg-[#dddddd] border border-[#c7c7c7] overflow-hidden">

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

              {/* Content */}
              <div className="mt-5">

                <h3 className="text-[20px] leading-8 font-semibold text-[#2b2b2b] max-w-[320px]">
                  Humans are much more smarter than AI
                </h3>

                <p className="mt-4 text-[14px] leading-7 text-[#8a8a8a]">
                  Lorem ipsum dolar sit amet consectetur.
                  Lorem ipsum dolar sit amet consectetur.
                </p>

                <button className="mt-5 text-[14px] font-medium text-[#4a4a4a] hover:text-black transition">
                  Learn more
                </button>

              </div>
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="flex justify-center mt-16">

          <button className="w-[120px] h-[48px] bg-black text-white text-[14px] font-semibold">
            Button
          </button>

        </div>
      </div>
    </section>
  );
};

export default BlogSection;