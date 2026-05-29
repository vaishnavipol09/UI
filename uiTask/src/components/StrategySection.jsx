import { motion } from "framer-motion";

const stats = [
  {
    title: "Happy Clients",
    value: "12K+",
  },
  {
    title: "Business Growth",
    value: "55%",
  },
  {
    title: "Projects Delivered",
    value: "5K+",
  },
  {
    title: "Client Satisfaction",
    value: "98%",
  },
];

const StrategySection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Our business strategy has helped many
            <br />
            businesses across the globe
          </h2>

          <p className="mt-6 text-gray-500 max-w-3xl mx-auto leading-8">
            We help businesses scale with innovative solutions, data-driven
            strategies, and technology that delivers measurable results across
            industries worldwide.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((item, index) => (
            <div
              key={index}
              className="text-center bg-gray-50 rounded-2xl py-8 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-3xl font-bold text-black">{item.value}</h3>

              <p className="text-gray-500 mt-2">{item.title}</p>
            </div>
          ))}
        </motion.div>

        {/* Large Banner Image */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Business Team"
              className="w-full h-[550px] md:h-[550px] object-cover hover:scale-105 transition-all duration-700"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StrategySection;
