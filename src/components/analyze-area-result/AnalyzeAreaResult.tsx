import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import MapPane from "./MapPane";
import ReportPane from "./ReportPane";

export default function AnalyzeAreaResult() {
  const locState = useLocation();
  const navigate = useNavigate();
  // selected location passed by navigate state
  const selectedLocation = locState.state?.location || "";
  const [loading, setLoading] = useState(true);
  const [modelData, setModelData] = useState(null);
  const [geo, setGeo] = useState<{ lat: number; lon: number } | null>(null); // {lat, lon}

  useEffect(() => {
    if (!selectedLocation) {
      // no location — go back
      navigate("/", { replace: true });
      return;
    }

    // 1) Geocode selected location using Nominatim (OpenStreetMap)
    const geocode = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            selectedLocation
          )}&limit=1`
        );
        const j = await res.json();
        if (j && j[0]) {
          setGeo({ lat: Number(j[0].lat), lon: Number(j[0].lon) });
        }
      } catch (err) {
        console.error("Geocode error", err);
      }
    };

    // 2) Call prediction API
    const fetchPrediction = async () => {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:8000/predict", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ location: selectedLocation }),
        });
        const json = await res.json();
        setModelData(json);
      } catch (err) {
        console.error("Prediction error", err);
      } finally {
        setLoading(false);
      }
    };

    geocode();
    fetchPrediction();
  }, [selectedLocation, navigate]);

  return (
    <section className="pt-28! px-8! py-10! bg-linear-to-b from-white to-indigo-100! min-h-screen!">
      <div className="w-full!">
        <div className="flex items-center gap-4 mb-6!">
          <button
            onClick={() => navigate(-1)}
            className="p-2! rounded-md! bg-white! shadow-sm! border border-gray-200!"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-3xl! font-bold!">
            Analysis — {selectedLocation}
          </h1>
        </div>

        {loading && (
          <div className="text-center! py-20!">
            <p className="text-gray-600!">
              Running analysis — fetching results...
            </p>
          </div>
        )}

        {!loading && modelData && (
          <div className="grid lg:grid-cols-2 gap-8! items-start!">
            {/* MapPane: map + visualizations */}
            <MapPane
              geo={geo}
              modelData={modelData}
              location={selectedLocation}
            />

            {/* ReportPane: detailed professional report */}
            <ReportPane modelData={modelData} location={selectedLocation} />
          </div>
        )}

        {!loading && !modelData && (
          <div className="text-center! py-10!">
            <p className="text-red-500!">
              Unable to load analysis. Please try again.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
