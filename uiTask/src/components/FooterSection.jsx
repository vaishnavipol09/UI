import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

const FooterSection = () => {
  return (
    <footer className="bg-[#f7f7f8] pt-24">
      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-3xl px-8 md:px-14 py-10 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div>
            <h2 className="text-3xl font-bold text-white">
              Need more information?
            </h2>

            <p className="text-gray-300 mt-3">
              Write your concern to us and our specialist will get back to you.
            </p>
          </div>

          <button className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300">
            Contact Us
          </button>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Logo */}
          <div>
            <div className="w-15 h-15 bg-black rounded-full flex items-center justify-center mb-5">
              <span className="text-white font-bold text-xl">LOGO</span>
            </div>

            <p className="text-gray-500 leading-7">
              We create modern digital experiences that help businesses grow,
              engage customers, and achieve long-term success.
            </p>
          </div>

          {/* Column 1 */}
          <div>
            <h4 className="font-bold text-lg mb-5">Company</h4>

            <ul className="space-y-3 text-gray-500">
              <li className="hover:text-black cursor-pointer">About Us</li>
              <li className="hover:text-black cursor-pointer">Services</li>
              <li className="hover:text-black cursor-pointer">Portfolio</li>
              <li className="hover:text-black cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-bold text-lg mb-5">Resources</h4>

            <ul className="space-y-3 text-gray-500">
              <li className="hover:text-black cursor-pointer">Blog</li>
              <li className="hover:text-black cursor-pointer">Careers</li>
              <li className="hover:text-black cursor-pointer">Support</li>
              <li className="hover:text-black cursor-pointer">FAQs</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-bold text-lg mb-5">Legal</h4>

            <ul className="space-y-3 text-gray-500">
              <li className="hover:text-black cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-black cursor-pointer">Terms</li>
              <li className="hover:text-black cursor-pointer">Cookies</li>
              <li className="hover:text-black cursor-pointer">Licenses</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-lg mb-5">Connect with us</h4>

            <div className="flex gap-3">
              <div className="w-11 h-11 rounded-full bg-gray-200 hover:bg-black hover:text-white flex items-center justify-center cursor-pointer transition">
                <FaFacebookF size={18} />
              </div>

              <div className="w-11 h-11 rounded-full bg-gray-200 hover:bg-black hover:text-white flex items-center justify-center cursor-pointer transition">
                <FaInstagram size={18} />
              </div>

              <div className="w-11 h-11 rounded-full bg-gray-200 hover:bg-black hover:text-white flex items-center justify-center cursor-pointer transition">
                <FaLinkedinIn size={18} />
              </div>

              <div className="w-11 h-11 rounded-full bg-gray-200 hover:bg-black hover:text-white flex items-center justify-center cursor-pointer transition">
                <FaXTwitter size={18} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
