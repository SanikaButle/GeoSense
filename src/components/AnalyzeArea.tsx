import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AnalyzeArea() {
  const [locations, setLocations] = useState([]);
  const [filteredLocations, setFilteredLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [searchText, setSearchText] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    // navigate and pass selection via state
    navigate("/analyze-area/result", { state: { location: selectedLocation } });
  };

  // Fetch data
  useEffect(() => {
    fetch("http://localhost:8000/locations")
      .then((res) => res.json())
      .then((data) => {
        setLocations(data.locations);
        setFilteredLocations(data.locations);
      });
  }, []);

  const handleSearch = (text: string) => {
    setSearchText(text);
    setDropdownOpen(true);

    const filtered = locations.filter((loc: string) =>
      loc.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredLocations(filtered);
  };

  const handleSelect = (location: string) => {
    setSelectedLocation(location);
    setSearchText(location);
    setDropdownOpen(false);
  };

  return (
    <section className="px-10! py-32! bg-linear-to-b from-white to-indigo-50 text-gray-900">
      {/* Header */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center! text-5xl! font-bold! text-gray-900!"
      >
        Analyze Your Area
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center! max-w-3xl! mx-auto! mt-6! text-lg! text-gray-600! leading-relaxed!"
      >
        Search for any locality and explore real-time neighbourhood insights
        using our smart analysis system.
      </motion.p>

      {/* Input Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-xl! mx-auto! mt-16! relative"
      >
        <div className="flex items-center gap-3 bg-white rounded-2xl! shadow-lg! border border-gray-200! cursor-text">
          <Search className="text-indigo-600 ml-5! my-1!" />
          <input
            type="text"
            placeholder="Search area e.g. Koregaon Park..."
            value={searchText}
            onChange={(e) => handleSearch(e.target.value)}
            className="flex-1! px-2! py-4! bg-transparent! outline-none! text-gray-700!"
            onFocus={() => setDropdownOpen(true)}
          />
        </div>

        {/* Dropdown */}
        {dropdownOpen && searchText && (
          <div className="absolute w-full! mt-2! bg-white shadow-xl! rounded-xl! max-h-56 overflow-y-auto border border-gray-200! z-20">
            {filteredLocations.length > 0 ? (
              filteredLocations.map((loc, index) => (
                <div
                  key={index}
                  onClick={() => handleSelect(loc)}
                  className="px-4! py-3! hover:bg-indigo-50! cursor-pointer! flex items-center gap-2"
                >
                  <MapPin size={18} className="text-indigo-600" />
                  <span className="text-gray-700 text-sm">{loc}</span>
                </div>
              ))
            ) : (
              <p className="px-4! py-3! text-gray-400! text-sm!">
                No match found
              </p>
            )}
          </div>
        )}
      </motion.div>

      {/* Analyze Button */}
      <motion.button
        whileHover={selectedLocation ? { scale: 1.05 } : {}}
        transition={{ duration: 0.3 }}
        disabled={!selectedLocation}
        onClick={handleAnalyze}
        className={`mt-10! mx-auto! block px-10! py-4! rounded-xl!
          font-semibold! text-lg! shadow-md! transition! cursor-pointer
          ${
            selectedLocation
              ? "bg-indigo-600 hover:bg-indigo-500! text-white!"
              : "bg-gray-300! text-gray-500! cursor-not-allowed!"
          }
        `}
      >
        Analyze Area
      </motion.button>
    </section>
  );
}
