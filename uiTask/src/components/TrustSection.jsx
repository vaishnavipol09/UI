import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const features = [
  {
    title: "Proven Industry Experience",
    desc: "Successfully delivering projects across multiple industries with measurable results.",
  },
  {
    title: "Transparent Communication",
    desc: "Keeping clients informed at every stage with clear and honest collaboration.",
  },
  {
    title: "Quality-Focused Development",
    desc: "Building reliable, scalable, and high-performance solutions tailored to business needs.",
  },
  {
    title: "Dedicated Customer Support",
    desc: "Providing continuous assistance and long-term support even after project delivery.",
  },
];

const TrustSection = () => {
  return (
    <section className="py-24 bg-[#f7f7f8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Why our clients trust us
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-500 leading-8">
            We build long-term partnerships by delivering innovative solutions,
            maintaining transparency, and consistently exceeding client
            expectations through quality-driven results.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Images */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="relative w-[400px] h-[380px]">
              {/* Top Left */}
              <div className="absolute top-0 left-0 w-50 h-50 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2"
                  alt=""
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>

              {/* Top Right */}
              <div className="absolute top-4 left-[210px] w-40 h-45 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978"
                  alt=""
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>

              {/* Bottom */}
              <div className="absolute top-[220px] left-8 w-45 h-45 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                  alt=""
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-8">
              {features.map((item, index) => (
                <div key={index} className="flex gap-4 group">
                  <CheckCircle2
                    size={22}
                    className="text-emerald-500 mt-1 shrink-0 group-hover:scale-110 transition"
                  />

                  <div>
                    <h4 className="font-semibold text-lg text-gray-900">
                      {item.title}
                    </h4>

                    <p className="text-gray-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-10 bg-black text-white px-8 py-4 rounded-xl font-medium hover:scale-105 hover:shadow-2xl transition-all duration-300">
              Button
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
