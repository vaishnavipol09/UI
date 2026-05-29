import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="max-w-7xl mx-auto min-h-[calc(100vh-80px)] px-6">
      <div className="grid lg:grid-cols-2 items-center min-h-[calc(100vh-80px)]">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Great design is
              <br />
              invisible
            </h1>

            <p className="text-gray-500 mt-6 max-w-md leading-8">
              Create beautiful digital experiences with modern design,
              thoughtful interactions, and seamless usability.
            </p>
          </div>

          <button className="group bg-black text-white px-8 py-4 rounded-xl flex items-center gap-2 hover:scale-105 hover:shadow-2xl transition-all duration-300">
            Button
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-all"
            />
          </button>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mt-10 lg:mt-0"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72"
              alt=""
              className="w-full h-[650px] object-cover hover:scale-105 transition-all duration-700"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-black/30"></div>
          </div>

          {/* Floating Card */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="absolute -bottom-8 left-8 bg-white rounded-2xl p-5 shadow-2xl"
          >
            <h4 className="font-bold text-lg">Modern Design</h4>
            <p className="text-gray-500 text-sm mt-1">Creative UI Experience</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
