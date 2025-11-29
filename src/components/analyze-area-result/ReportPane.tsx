// ReportPane.jsx
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { motion } from "framer-motion";

function InfoCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white! p-3! rounded-lg! shadow-sm! text-center!">
      <div className="text-xs! text-gray-500!">{label}</div>
      <div className="text-lg! font-bold! mt-1!">{value}</div>
    </div>
  );
}

export default function ReportPane({
  modelData,
  location,
}: {
  modelData: any;
  location: string;
}) {
  const insights = modelData?.insights ?? {};
  const hourly = modelData?.hourly_forecast ?? [];
  const traffic = insights.traffic_stats || {};
  const lifestyle = insights.lifestyle_insights || {};
  const poi = insights.poi_breakdown || {};
  const scores = insights.scores || {};

  // Chart data with speed & congestion per hour
  const chartData = hourly.map((h: any) => ({
    hour: `${h.hour}:00`,
    speed: Number(h.current_speed?.toFixed(1)),
    congestion: Number((h.congestion_ratio ?? 0) * 100),
  }));

  // Ideal times cards
  const idealTimes = Array.isArray(lifestyle.ideal_times)
    ? lifestyle.ideal_times
    : [];

  return (
    <motion.div className="bg-white! rounded-2xl! shadow-lg! p-6!">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl! font-semibold!">Analysis Report</h3>
          <p className="text-sm! text-gray-500! mt-1!">{location}</p>
        </div>
        <div className="text-right">
          {insights.zone_classification?.primary && (
            <span className="bg-indigo-100! text-indigo-800! px-3! py-1! rounded-full! text-md! font-bold!">
              {insights.zone_classification.primary}
            </span>
          )}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-5! bg-indigo-50! p-4! rounded-lg! border-l-4 border-indigo-400!">
        <p className="text-sm! text-gray-700!">
          This residential area has{" "}
          <span className="font-semibold!">{insights.activity_hours ?? 0}</span>{" "}
          hours of increased activity. Average congestion:{" "}
          <span className="font-semibold! text-red-500!">
            {(traffic.avg_congestion * 100 || 0).toFixed(0)}%
          </span>
          . Generally{" "}
          <span className="font-semibold!">
            {traffic.avg_congestion > 0.7 ? "busy" : "calm"}
          </span>
          .
        </p>
      </div>

      {/* Top Cards */}
      <div className="mt-6! grid grid-cols-3 gap-3!">
        <InfoCard label="Parking" value={lifestyle.parking_difficulty ?? "—"} />
        <InfoCard label="Walkability" value={lifestyle.walkability ?? "—"} />
        <InfoCard label="Safety" value={lifestyle.safety_score ?? "—"} />
        <InfoCard label="Commute" value={scores.commute_friendliness ?? "—"} />
        <InfoCard
          label="Family Friendly"
          value={scores.family_friendliness ?? "—"}
        />
        <InfoCard
          label="Walkability Score"
          value={scores.walkability_score ?? "—"}
        />
      </div>

      {/* Ideal Times */}
      {idealTimes.length > 0 && (
        <div className="mt-4! grid grid-cols-3 gap-3!">
          {idealTimes.map((t: string, i: number) => (
            <div
              key={i}
              className="bg-indigo-50! rounded-lg! p-3! text-center! shadow-sm!"
            >
              <div className="text-xs! text-gray-500! font-semibold!">
                {t.split(":")[0]}
              </div>
              <div className="text-lg! font-bold! mt-1!">{t.split(":")[1]}</div>
            </div>
          ))}
        </div>
      )}

      {/* Chart */}
      <div className="mt-6! relative">
        <div className="flex justify-between items-center mb-2!">
          <div className="text-sm! text-gray-500! font-semibold!">
            Hourly Speed & Congestion
          </div>
          <div className="flex gap-2!">
            <span className="bg-purple-100! text-purple-800! px-2! py-1! rounded-full! text-xs! font-semibold!">
              Speed
            </span>
            <span className="bg-red-100! text-red-800! px-2! py-1! rounded-full! text-xs! font-semibold!">
              Congestion
            </span>
          </div>
        </div>
        <div style={{ width: "100%", height: 180 }}>
          <ResponsiveContainer>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="speedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#A78BFA" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="congestionGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" tick={{ fontSize: 11 }} />
              <YAxis
                yAxisId="left"
                orientation="left"
                tick={{ fontSize: 11 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 11 }}
              />
              <Tooltip />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="speed"
                stroke="#6366F1"
                fill="url(#speedGrad)"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="congestion"
                stroke="#EF4444"
                fill="url(#congestionGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* POI */}
      <div className="mt-6!">
        <h4 className="text-sm! font-semibold!">POI Breakdown</h4>
        <div className="grid grid-cols-2 gap-3! mt-3!">
          {Object.entries(poi).map(([k, v]) => (
            <div key={k} className="bg-gray-50! p-3! rounded-lg!">
              <div className="text-sm! text-gray-500!">{k}</div>
              <div className="font-semibold!">
                {typeof v === "object" ? JSON.stringify(v) : String(v)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6! text-xs! text-gray-400!">
        Data driven summary — model predictions are approximate and for
        demo/hackathon use only.
      </div>
    </motion.div>
  );
}
