import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const blogs = [
  {
    image: "https://images.unsplash.com/photo-1484417894907-623942c8ee29",
    title: "The Future of Modern Web Development",
    desc: "Explore the latest trends in React, AI-powered applications, and scalable frontend architecture.",
  },
  {
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    title: "How Great Design Improves User Experience",
    desc: "Learn how thoughtful design decisions can increase engagement and customer satisfaction.",
  },
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    title: "Building High-Performance Digital Products",
    desc: "Best practices for creating fast, secure, and reliable web applications for modern businesses.",
  },
];

const BlogSection = () => {
  return (
    <section className="py-24 bg-[#f7f7f8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Latest Blog
          </h2>
        </motion.div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt=""
                  className="w-full h-60 object-cover hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 leading-snug">
                  {blog.title}
                </h3>

                <p className="text-gray-500 mt-4 leading-7">{blog.desc}</p>

                <button className="mt-6 flex items-center gap-2 font-semibold text-black group">
                  Learn more
                  <ArrowUpRight
                    size={18}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-14">
          <button className="bg-black text-white px-10 py-4 rounded-xl font-medium hover:scale-105 hover:shadow-2xl transition-all duration-300">
            Button
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
