import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Jacqueline Wright",
    role: "Customer",
    review:
      "Working with this team was a fantastic experience. Their professionalism and attention to detail exceeded our expectations.",
  },
  {
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Michael Johnson",
    role: "Customer",
    review:
      "The final product was delivered on time and perfectly matched our requirements. Highly recommended.",
  },
];

const ClientsSection = () => {
  return (
    <section className="py-24 bg-[#f7f7f8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Happy Clients
          </h2>
        </div>

        {/* Testimonials */}
        <div className="flex items-center gap-6">
          {/* Left Arrow */}
          <button className="hidden lg:flex w-12 h-12 rounded-full bg-white shadow-md items-center justify-center hover:shadow-xl transition">
            <ChevronLeft />
          </button>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-8 flex-1">
            {testimonials.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300"
              >
                <p className="text-gray-500 leading-8">{item.review}</p>

                <div className="flex items-center gap-4 mt-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />

                  <div>
                    <h4 className="font-semibold text-gray-900">{item.name}</h4>

                    <p className="text-sm text-gray-500">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Arrow */}
          <button className="hidden lg:flex w-12 h-12 rounded-full bg-white shadow-md items-center justify-center hover:shadow-xl transition">
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
