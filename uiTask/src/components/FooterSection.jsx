const FooterSection = () => {
  return (
    <footer className="w-full bg-[#f3f3f3] pt-20">

      {/* CTA BOX */}
      <div className="max-w-[1180px] mx-auto px-6">

        <div className="bg-[#222222] rounded-[10px] px-14 py-10 flex items-center justify-between">

          {/* LEFT */}
          <div>

            <h2 className="text-[28px] font-bold text-white">
              Need more information?
            </h2>

            <p className="mt-3 text-[16px] text-[#d7d7d7]">
              Write your concern to us and our specialist will get back to you.
            </p>

          </div>

          {/* BUTTON */}
          <button className="w-[110px] h-[54px] rounded-[4px] bg-[#f1f1f1] text-[#222] text-[15px] font-semibold">
            Button
          </button>

        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="mt-14 bg-[#efefef]">

        <div className="max-w-[1180px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* LOGO */}
          <div>

            <div className="w-[52px] h-[52px] rounded-full bg-black flex items-center justify-center">
              <span className="text-white text-[22px] font-bold">
                ⌘
              </span>
            </div>

            <p className="mt-7 text-[14px] leading-8 text-[#8b8b8b] max-w-[220px]">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
              sintelit officia consequat
            </p>
          </div>

          {/* COLUMN 1 */}
          <div>

            <h3 className="text-[16px] font-semibold text-[#2b2b2b]">
              Heading
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

            </div>
          </div>

          {/* COLUMN 2 */}
          <div>

            <h3 className="text-[16px] font-semibold text-[#2b2b2b]">
              Heading
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

            </div>
          </div>

          {/* COLUMN 3 */}
          <div>

            <h3 className="text-[16px] font-semibold text-[#2b2b2b]">
              Heading
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

              <a href="#" className="text-[14px] text-[#8b8b8b]">
                Link here
              </a>

            </div>
          </div>

          {/* SOCIAL */}
          <div>

            <h3 className="text-[16px] font-semibold text-[#2b2b2b]">
              Connect with us
            </h3>

            <div className="mt-6 flex items-center gap-3">

              <div className="w-[40px] h-[40px] rounded-full bg-[#d3d3d3]"></div>

              <div className="w-[40px] h-[40px] rounded-full bg-[#d3d3d3]"></div>

              <div className="w-[40px] h-[40px] rounded-full bg-[#d3d3d3]"></div>

              <div className="w-[40px] h-[40px] rounded-full bg-[#d3d3d3]"></div>

            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default FooterSection;