import { motion } from "framer-motion";
import { FaAmazon, FaSpotify, FaMicrosoft } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const partners = [
  {
    icon: FcGoogle,
    name: "Google",
  },
  {
    icon: FaAmazon,
    name: "Amazon",
  },
  {
    icon: FaMicrosoft,
    name: "Microsoft",
  },
  {
    icon: FaSpotify,
    name: "Spotify",
  },
];

const PartnersSection = () => {
  return (
    <section className="py-24 bg-[#f7f7f8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Partners
          </h2>
        </motion.div>

        {/* Partner Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {partners.map((partner, index) => {
            const Icon = partner.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl border border-gray-100 shadow-md hover:shadow-xl p-8 flex items-center justify-center gap-4"
              >
                {/* Google */}
                {partner.name === "Google" && <FcGoogle className="text-5xl" />}

                {/* Amazon */}
                {partner.name === "Amazon" && (
                  <svg
                    viewBox="0 0 64 64"
                    className="w-12 h-12"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <text
                      x="12"
                      y="35"
                      fontSize="60"
                      fontWeight="bold"
                      fill="black"
                      fontFamily="Arial"
                    >
                      a
                    </text>

                    <path
                      d="M8 45 C20 55, 44 55, 56 45"
                      stroke="#FF9900"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                    />

                    <path
                      d="M48 42 L56 45 L51 50"
                      stroke="#FF9900"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}

                {/* Microsoft */}
                {partner.name === "Microsoft" && (
                  <div className="grid grid-cols-2 gap-1 w-10 h-10">
                    <div className="bg-[#F25022] rounded-sm"></div>
                    <div className="bg-[#7FBA00] rounded-sm"></div>
                    <div className="bg-[#00A4EF] rounded-sm"></div>
                    <div className="bg-[#FFB900] rounded-sm"></div>
                  </div>
                )}

                {/* Spotify */}
                {partner.name === "Spotify" && (
                  <div className="w-12 h-12 bg-[#1DB954] rounded-full flex items-center justify-center">
                    <FaSpotify className="text-black text-2xl" />
                  </div>
                )}

                <span className="text-xl font-semibold text-gray-700">
                  {partner.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default PartnersSection;
