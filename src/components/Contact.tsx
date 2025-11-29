import { motion } from "framer-motion";
import { Mail, User, MessageSquare, NotebookPen } from "lucide-react";

export default function Contact() {
  return (
    <section className="px-8! py-32! bg-linear-to-b from-indigo-50 to-white text-gray-800">
      {/* Section Header */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl! font-extrabold text-center! text-gray-900"
      >
        Contact Us
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="max-w-3xl! mx-auto! text-center! mt-6! text-lg! text-gray-600 leading-relaxed!"
      >
        Have a suggestion or want to support this hackathon project?
        <br /> We'd love to hear from you!
      </motion.p>

      {/* Contact Form */}
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl! mx-auto! mt-16! space-y-6!"
      >
        {/* Name */}
        <div>
          <label className="font-semibold text-gray-700! flex items-center gap-2">
            <User className="text-indigo-600" size={20} /> Full Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full! mt-2! p-4! border border-gray-300! rounded-xl! focus:border-indigo-500! outline-none transition"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="font-semibold text-gray-700! flex items-center gap-2">
            <Mail className="text-indigo-600" size={20} /> Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full! mt-2! p-4! border border-gray-300! rounded-xl! focus:border-indigo-500! outline-none transition"
            required
          />
        </div>

        {/* Subject */}
        <div>
          <label className="font-semibold text-gray-700! flex items-center gap-2">
            <NotebookPen className="text-indigo-600" size={20} /> Subject
          </label>
          <input
            type="text"
            placeholder="What’s this about?"
            className="w-full! mt-2! p-4! border border-gray-300! rounded-xl! focus:border-indigo-500! outline-none transition"
            required
          />
        </div>

        {/* Message */}
        <div>
          <label className="font-semibold text-gray-700! flex items-center gap-2">
            <MessageSquare className="text-indigo-600" size={20} /> Message
          </label>
          <textarea
            placeholder="Write your message..."
            className="w-full! mt-2! p-4! border border-gray-300! rounded-xl! focus:border-indigo-500! outline-none transition resize-none"
            required
          ></textarea>
        </div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          type="submit"
          className="w-full! bg-indigo-600 hover:bg-indigo-500! text-white! font-semibold! text-lg! py-4! rounded-xl! shadow-lg! transition"
        >
          Send Message
        </motion.button>
      </motion.form>
    </section>
  );
}
