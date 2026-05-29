import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 h-20 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{
            scale: 1.08,
            rotate: 5,
          }}
          transition={{ duration: 0.3 }}
          className="cursor-pointer"
        >
          <svg
            viewBox="0 0 100 100"
            xmlns="http://www.w3.org/2000/svg"
            className="w-14 h-14"
          >
            <circle cx="50" cy="50" r="48" fill="#000" />

            <path
              d="M38 63C31 63 26 58 26 51V49C26 42 31 37 38 37H44V49H40C38 49 37 50 37 52V60C37 62 38 63 40 63H50V74H38Z"
              fill="white"
            />

            <path
              d="M37 38C37 31 42 26 49 26H51C58 26 63 31 63 38V44H51V40C51 38 50 37 48 37H40C38 37 37 38 37 40V50H26V38H37Z"
              fill="white"
            />

            <path
              d="M62 37C69 37 74 42 74 49V51C74 58 69 63 62 63H56V51H60C62 51 63 50 63 48V40C63 38 62 37 60 37H50V26H62V37Z"
              fill="white"
            />

            <path
              d="M63 62C63 69 58 74 51 74H49C42 74 37 69 37 62V56H49V60C49 62 50 63 52 63H60C62 63 63 62 63 60V50H74V62H63Z"
              fill="white"
            />
          </svg>
        </motion.div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-600">
          {["Link 1", "Link 2", "Link 3", "Link 4", "Link 5"].map(
            (item, index) => (
              <li
                key={index}
                className="relative cursor-pointer transition-all duration-300 hover:text-black after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </li>
            ),
          )}
        </ul>

        {/* Button */}
        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="bg-black text-white px-7 py-3 rounded-lg font-medium shadow-lg hover:shadow-2xl transition-all duration-300"
        >
          Button
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
