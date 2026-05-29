const Navbar = () => {
  return (
    <header className="h-[54px] bg-white border-b border-[#e5e5e5]">
      <div className="max-w-[1400] mx-auto px-6 md:px-10 h-[80] flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
            <span className="text-white text-2xl font-bold">⌘</span>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-12 text-[14px] text-gray-700">
          <a href="#" className="hover:text-black transition">
            Link 1
          </a>

          <a href="#" className="hover:text-black transition">
            Link 2
          </a>

          <a href="#" className="hover:text-black transition">
            Link 3
          </a>

          <a href="#" className="hover:text-black transition">
            Link 4
          </a>

          <a href="#" className="hover:text-black transition">
            Link 5
          </a>
        </nav>

        {/* Button */}
        <button className="bg-black text-white px-8 py-3 text-sm font-medium hover:bg-gray-800 transition">
          Button
        </button>
      </div>
    </header>
  );
};

export default Navbar;