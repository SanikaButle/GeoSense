// function Home() {
//   return (
//     <section className="h-screen bg-linear-to-b from-blue-100 to-white flex flex-col justify-center items-center text-center px-6">
//       <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
//         Neighbourhood Pulse Analyzer
//       </h2>
//       <p className="text-xl text-gray-700 max-w-2xl mb-8">
//         Understand the real-time character, safety, and activity level of any
//         neighbourhood.
//       </p>
//       <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold text-lg shadow-md">
//         Explore More
//       </button>
//     </section>
//   );
// }

// export default Home;
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Map, Activity, Building } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-10! p-10 w-full overflow-hidden bg-linear-to-br from-blue-50 to-indigo-100">
      {/* ===== HERO SECTION ===== */}
      <section className="min-h-screen flex flex-col lg:flex-row items-center justify-around px-10!">
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="max-w-xl"
        >
          <h1 className="text-6xl font-extrabold leading-tight text-gray-900">
            Smarter Mobility & Safer
            <span className="bg-linear-to-r from-blue-600 to-indigo-700 text-transparent bg-clip-text">
              {" "}
              Neighbourhoods
            </span>
          </h1>
          <p className="mt-6! text-lg text-gray-600">
            Real-time geo-intelligence to help citizens understand local safety,
            crowd activity & area behaviour instantly.
          </p>

          <Link
            to="/analyze-area"
            className="inline-block mt-10! bg-indigo-600 hover:bg-indigo-700 text-white px-10! py-4! text-xl font-bold rounded-full shadow-xl"
          >
            Start Exploring
          </Link>
        </motion.div>

        <motion.img
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          src="https://intellicene.com/wp-content/uploads/2024/07/sdfsdfsd6910.png"
          alt="City Insight"
          className="w-[500px] drop-shadow-2xl"
        />
      </section>

      {/* ===== REAL URBAN PROBLEM ===== */}

      <section className="px-8! py-24! bg-white">
        <h2 className="text-4xl font-bold text-center text-gray-900">
          Modern Urban Challenges
        </h2>
        <p className="text-center text-gray-600 mt-4! max-w-3xl mx-auto!">
          People struggle to know whether a place is safe or too active at a
          certain time. GeoSense answers real public questions.
        </p>

        <div className="grid lg:grid-cols-4 sm:grid-cols-2 gap-8 mt-16!">
          {[
            { text: "Is this area safe in the evening?", icon: "🛡️" },
            { text: "Is this road too crowded right now?", icon: "🚦" },
            { text: "Is there a calmer nearby route?", icon: "🛤️" },
            {
              text: "Is this location family-friendly or nightlife-heavy?",
              icon: "🏘️",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative p-6! bg-linear-to-r from-blue-50 to-indigo-50 shadow-lg rounded-3xl border border-gray-100 flex flex-col items-center transition-all duration-300 cursor-pointer"
            >
              <span className="text-8xl mb-4!">{item.icon}</span>
              <p className="text-gray-700 font-semibold">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== HOW GEOSENSE WORKS ===== */}
      <section className="px-8! py-24! bg-slate-900 text-white">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="text-4xl font-bold text-center mb-12! relative after:content-[''] after:block after:w-24! after:h-1 after:bg-linear-to-r after:from-blue-500 after:to-purple-600 after:mx-auto! after:mt-4!"
        >
          Powered by Smart Location Intelligence
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10! max-w-6xl mx-auto!">
          {[
            {
              icon: Map,
              title: "TomTom Search API",
              desc: "Fetch POIs & coordinates for locality insights.",
            },
            {
              icon: Activity,
              title: "Traffic Flow API",
              desc: "Real-time crowd & congestion awareness.",
            },
            {
              icon: Building,
              title: "Pulse Logic Engine",
              desc: "Classifies the area into 4 behaviour zones.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.03 }}
              className="bg-linear-to-br from-blue-600/20 via-indigo-600/20 to-purple-600/20 p-8! rounded-3xl border border-white/20 backdrop-blur-md shadow-xl flex flex-col items-center text-center transition-all duration-300"
            >
              <item.icon size={55} className="text-white mb-4!" />
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="text-white/80 mt-2! leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== PULSE ZONES WITH IMAGES ===== */}
      <section className="px-8! py-24! bg-gray-50">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900">
          What Kind of Area Are You In?
        </h2>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8 mt-16!">
          {[
            {
              title: "Quiet Zones",
              color: "green",
              img: "src/assets/quiet-zone.png",
              desc: "Parks + residential 🡆 calmer evening walks.",
            },
            {
              title: "Balanced",
              color: "blue",
              img: "src/assets/balanced.png",
              desc: "Moderate activity — daily life with comfort.",
            },
            {
              title: "Hyper-Active",
              color: "red",
              img: "src/assets/hyper-active.png",
              desc: "Nightlife + high crowd & energy hotspots.",
            },
            {
              title: "Industrial Zones",
              color: "gray",
              img: "src/assets/industrial.png",
              desc: "Heavy vehicles — avoid during rush hours.",
            },
          ].map((zone, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-3xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img
                  src={zone.img}
                  alt={zone.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
                <div
                  className={`absolute bottom-0 left-0 w-full h-2 bg-linear-to-r from-${zone.color}-400 to-${zone.color}-600`}
                ></div>
              </div>
              <div className="p-6!">
                <h3
                  className={`text-2xl font-bold text-${zone.color}-600 mb-2!`}
                >
                  {zone.title}
                </h3>
                <p className="text-gray-600">{zone.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== SOCIAL IMPACT ===== */}
      {/* <section className="px-10 py-28 bg-linear-to-b from-indigo-50 to-white">
        <h2 className="text-4xl font-bold text-center text-gray-900">
          Who Does It Help?
        </h2>

        <p className="text-center max-w-3xl mx-auto mt-6 text-gray-700 text-lg">
          Women traveling alone, children, seniors, students & delivery workers
          benefit the most from safer movement decisions.
        </p>

        <motion.img
          whileInView={{ y: [20, 0] }}
          transition={{ duration: 0.8 }}
          src="https://cdn.pixabay.com/photo/2015/09/02/13/17/family-918479_1280.jpg"
          alt="Community"
          className="mx-auto mt-10 w-[400px] rounded-3xl shadow-xl"
        />
      </section> */}
      <section className="px-8! py-24! bg-linear-to-b from-indigo-50 to-white">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900">
          Who Does It Help?
        </h2>

        {/* <div className="flex flex-row justify-between items-center flex-wrap px-10! gap-10"> */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative mx-auto! mt-14! w-60"
        >
          {/* Soft glow behind the image */}
          <div className="absolute inset-0 blur-3xl bg-indigo-200 opacity-40 rounded-3xl -z-10"></div>

          <img
            src="src/assets/safe-secure.png"
            alt="Community"
            className="w-full rounded-3xl shadow-xl object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        </motion.div>
        <h6 className="text-center max-w-3xl mx-auto! mt-6! text-gray-700 text-2xl font-bold">
          Women traveling alone, children, seniors, students & delivery workers
          benefit the most from safer movement decisions.
        </h6>
        {/* </div> */}
      </section>
    </div>
  );
}
