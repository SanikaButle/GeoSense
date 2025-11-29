import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full py-4! px-12! fixed top-0 left-0 bg-white/60 backdrop-blur-md shadow-md z-50 flex justify-between items-center border-b border-blue-100"
    >
      <NavLink to="/">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-4xl font-extrabold tracking-wide bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 text-transparent bg-clip-text drop-shadow-sm cursor-pointer"
        >
          GeoSense
        </motion.h1>
      </NavLink>

      <ul className="flex gap-15 text-lg font-semibold">
        {[
          { name: "Home", link: "/" },
          { name: "About", link: "/about" },
          { name: "Analyze Area", link: "/analyze-area" },
          { name: "Contact", link: "/contact" },
        ].map((item, index) => (
          <motion.li
            key={index}
            whileHover={{ scale: 1.12 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <NavLink
              to={item.link}
              className={({ isActive }) =>
                `relative px-2! transition-all duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[3px] after:rounded-full after:transition-transform after:duration-300 after:origin-left ${
                  isActive
                    ? "text-indigo-600 after:bg-indigo-600 after:scale-x-100"
                    : "text-gray-700 hover:text-indigo-600 after:bg-indigo-600 after:scale-x-0 hover:after:scale-x-100"
                }`
              }
            >
              {item.name}
            </NavLink>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
}

export default Navbar;
