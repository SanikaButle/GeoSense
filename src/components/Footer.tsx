import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-linear-to-b from-gray-900 to-black text-gray-300 px-8! md:px-16! pt-16! pb-4!">
      <div className="max-w-7xl mx-auto! grid md:grid-cols-3 gap-12!">
        {/* Brand Info */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold text-white"
          >
            GeoSense
          </motion.h3>
          <p className="mt-4! text-gray-400 leading-relaxed">
            Smart insights for safer and better urban movement.
          </p>

          {/* Social Icons */}
          <div className="flex gap-5! mt-6!">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                target="_blank"
                whileHover={{ scale: 1.2 }}
                className="p-2! rounded-xl bg-gray-800 hover:bg-gray-700 transition"
              >
                <Icon size={20} className="text-gray-300" />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Useful Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4!">
            Quick Links
          </h4>
          <ul className="space-y-3! text-gray-400">
            <li>
              <a href="#" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Features
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4!">
            Stay Updated
          </h4>
          <p className="text-gray-400">
            Subscribe to get safety and mobility insights.
          </p>
          <div className="flex items-center mt-5! gap-2!">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4! py-2! rounded-lg bg-gray-800 text-gray-300 placeholder-gray-500 border border-gray-700 outline-none focus:border-indigo-500 transition"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4! py-2! rounded-lg font-medium transition"
            >
              Join
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <motion.div
        whileInView={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        transition={{ duration: 1.2 }}
        className="border-t border-gray-800 mt-12! pt-6! text-center text-gray-500 text-sm"
      >
        © {new Date().getFullYear()} Neighbourhood Pulse — All rights reserved.
      </motion.div>
    </footer>
  );
}
