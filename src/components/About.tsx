import { motion } from "framer-motion";
import { Users2, Target, Lightbulb, Globe2 } from "lucide-react";

export default function About() {
  const teamMembers = [
    {
      name: "Sanika Butle",
      img: "src/assets/member-sanika.png",
    },
    {
      name: "Sakshi Khedekar",
      img: "src/assets/user.png",
    },
    {
      name: "Dipali Gangarde",
      img: "src/assets/user.png",
    },
    {
      name: "Tejaswini Durge",
      img: "src/assets/user.png",
    },
  ];

  return (
    <section className="px-8! pt-32! pb-8! bg-linear-to-b from-indigo-50 to-white text-gray-800">
      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl! font-extrabold text-center! text-gray-900"
      >
        About Geosense
      </motion.h1>

      {/* Intro */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="max-w-4xl! mx-auto! text-center! mt-8! text-lg! text-gray-700 leading-relaxed!"
      >
        Empowering users with real-time neighbourhood intelligence to make
        safer, smarter and stress-free movement choices across cities.
      </motion.p>

      {/* Problem + Solution */}
      <div className="grid md:grid-cols-2 gap-16 mt-20!">
        {/* Problem */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.7 }}
          className="text-center!"
        >
          <h2 className="flex justify-center items-center gap-3 text-3xl font-semibold text-gray-900">
            <Target className="text-indigo-600" /> Problem We Solve
          </h2>
          <p className="mt-6! text-gray-600 leading-relaxed!">
            Navigation apps show routes, not the vibe or safety of locations. We
            fill this gap through contextual neighbourhood awareness.
          </p>
        </motion.div>

        {/* Solution */}
        <motion.div
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.7 }}
          className="text-center!"
        >
          <h2 className="flex pl-8! justify-start gap-3 text-3xl font-semibold text-gray-900">
            <Lightbulb className="text-indigo-600" /> What We Offer
          </h2>
          <ul className="mt-6! text-gray-600 space-y-3 list-disc text-left! mx-auto! max-w-sm!">
            <li>Real-time safety & activity insights</li>
            <li>Time-based neighbourhood behavior</li>
            <li>Focused on vulnerable groups</li>
            <li>Decision support for urban movement</li>
          </ul>
        </motion.div>
      </div>

      {/* Zones */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white shadow-xl rounded-3xl p-12! mt-20! text-center! border border-indigo-100!"
      >
        <h2 className="text-3xl font-semibold text-gray-900">
          Neighbourhood Pulse Zones
        </h2>
        <p className="max-w-3xl! mx-auto! mt-5! text-gray-600 leading-relaxed!">
          We classify cities into: Quiet Zones, Balanced Neighbourhoods,
          Hyper-Active Hubs, and Industrial Zones.
        </p>
      </motion.div>

      {/* Social Impact */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-20! text-center! max-w-4xl! mx-auto!"
      >
        <h2 className="flex justify-center items-center gap-3 text-3xl font-semibold text-gray-900">
          <Globe2 className="text-indigo-600" /> Social Impact
        </h2>
        <p className="mt-6! text-gray-600 leading-relaxed!">
          Geosense helps women, seniors, parents, students, delivery workers and
          everyday citizens choose safer & calmer travel decisions.
        </p>
      </motion.div>

      {/* Future Scope */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-indigo-600 text-white p-8! rounded-3xl shadow-lg mt-20!"
      >
        <h2 className="text-3xl font-semibold text-center!">Future Scope</h2>

        <ul className="grid md:grid-cols-2 gap-x-28! gap-y-4! list-disc mt-14! pl-20! text-indigo-100">
          <li>AI-based crime & incident prediction</li>
          <li>Community-driven safety ratings</li>
          <li>Personalized navigation advice</li>
          <li>Dynamic vibe heatmaps</li>
          <li>SOS-aware smart routing</li>
          <li>Insight learning via user feedback</li>
        </ul>
      </motion.div>

      {/* Team */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-20! text-center!"
      >
        <h2 className="flex justify-center gap-3 text-3xl font-semibold text-gray-900">
          <Users2 className="text-indigo-600" /> Meet the Team
        </h2>
        <p className="mt-5! text-gray-600 max-w-3xl mx-auto!">
          A group of passionate innovators building this idea for a hackathon
          challenge.
        </p>

        <div className="mt-14! grid sm:grid-cols-2 md:grid-cols-4 gap-10! text-center">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6! flex flex-row gap-x-8! bg-white border rounded-xl shadow hover:shadow-xl transition"
            >
              <div className="w-25 h-25 mx-auto rounded-full bg-indigo-100 ">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-25 h-25 object-cover rounded-full border-2 border-indigo-200 shadow-sm"
                />
              </div>
              <div className="flex flex-col gap-y-4 justify-center">
                <h3 className="font-bold text-gray-900 text-start">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-500">Hackathon Innovator</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
