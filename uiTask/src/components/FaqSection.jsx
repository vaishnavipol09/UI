import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How long does it take to complete a project?",
    answer:
      "Project timelines depend on complexity, features, and requirements. Most projects are completed within 2-8 weeks.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes, we provide maintenance, support, and feature enhancements after project delivery.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Absolutely. We can modernize your existing website and improve performance and user experience.",
  },
];

const FaqSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-[#f7f7f8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692"
                alt="FAQ"
                className="w-full h-[500px] object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </motion.div>

          {/* Right FAQ */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-10">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => setActive(active === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="font-semibold text-gray-900">
                      {faq.question}
                    </span>

                    {active === index ? (
                      <Minus size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </button>

                  <AnimatePresence>
                    {active === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="px-6 pb-6 text-gray-500 leading-7">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
