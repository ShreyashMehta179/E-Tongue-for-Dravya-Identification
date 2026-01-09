import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  CategoryScale,
  type ChartOptions,
  type TooltipItem,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

interface TrendData {
  ph: number[];
  tds: number[];
  turbidity: number[];
  timestamps: string[];
}

interface TrendLineChartProps {
  data: TrendData;
  isLiveMode: boolean;
}

/* ========= REAL-TIME CLASSIFIER (FINAL DATASET RULES) ========= */

function classifySample(ph: number, tds: number, turb: number) {

  /* -------- ROCK SALT -------- */
  const isRockSalt =
    ph >= 4.8 && ph <= 6.2 &&
    tds >= 1000 && tds <= 1300 &&
    turb >= 2400 && turb <= 3000;   // UPDATED VALUE ✔

  if (isRockSalt) return "PURE ROCK SALT";

  /* -------- NEEM -------- */
  const isNeem =
    ph >= 5.7 && ph <= 6.7 &&
    tds >= 280 && tds <= 360 &&
    turb >= 9.5 && turb <= 13;

  if (isNeem) return "PURE NEEM";

  /* -------- TURMERIC -------- */
  const isTurmeric =
    ph >= 5.5 && ph <= 6.3 &&
    tds >= 330 && tds <= 450 &&
    turb >= 7 && turb <= 10;

  if (isTurmeric) return "PURE TURMERIC";

  /* -------- OTHERWISE -------- */
  return "IMPURE / UNKNOWN SAMPLE";
}

export function TrendLineChart({ data, isLiveMode }: TrendLineChartProps) {

  // latest sensor values (REALTIME)
  const latestPH = Number(data.ph.at(-1) ?? 0);
  const latestTDS = Number(data.tds.at(-1) ?? 0);
  const latestNTU = Number(data.turbidity.at(-1) ?? 0);

  // realtime classification
  const status = classifySample(latestPH, latestTDS, latestNTU);

  // color mapping
  const statusClass =
    status.includes("PURE")
      ? "bg-green-200 text-green-900"
      : status.includes("IMPURE")
      ? "bg-red-200 text-red-900"
      : "bg-yellow-200 text-yellow-900";

  /* -------- CHART DATA -------- */

  const chartData = {
    labels: data.timestamps,
    datasets: [
      {
        label: "pH",
        data: data.ph,
        borderColor: "#8b5cf6",
        pointRadius: 3,
        borderWidth: 2,
        tension: 0.25,
      },
      {
        label: "TDS (ppm)",
        data: data.tds,
        borderColor: "#22c55e",
        pointRadius: 3,
        borderWidth: 2,
        tension: 0.25,
      },
      {
        label: "Turbidity (NTU)",
        data: data.turbidity,
        borderColor: "#f59e0b",
        pointRadius: 3,
        borderWidth: 2,
        tension: 0.25,
      },
    ],
  };

  /* -------- CHART OPTIONS -------- */

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: { position: "top" },
      tooltip: {
        intersect: false,
        callbacks: {
          title: (ctx: TooltipItem<"line">[]) =>
            `Time: ${ctx[0]?.label ?? ""}`,
        },
      },
    },

    interaction: { mode: "nearest", intersect: false },

    scales: {
      x: { grid: { display: false } },
      y: { title: { display: true, text: "Sensor Value" } },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="glass-card rounded-3xl p-8"
    >
      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <h3 className="text-xl font-bold">Real-Time Sensor Trend</h3>

        {isLiveMode && (
          <motion.div
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="px-3 py-1 rounded-full bg-blue-100 text-blue-700"
          >
            ● Live
          </motion.div>
        )}
      </div>

      {/* REAL-TIME STATUS */}
      <div
        className={`mb-4 px-4 py-2 rounded-xl font-semibold text-center ${statusClass}`}
      >
        Status: {status}
      </div>

      {/* GRAPH */}
      <div className="h-72 md:h-80">
        <Line data={chartData} options={options} />
      </div>

      {/* LIVE CURRENT VALUES */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="p-3 rounded-xl bg-gray-100">
          <div className="text-xs text-gray-500">pH</div>
          <div className="text-sm font-semibold">{latestPH.toFixed(2)}</div>
        </div>

        <div className="p-3 rounded-xl bg-gray-100">
          <div className="text-xs text-gray-500">TDS</div>
          <div className="text-sm font-semibold">
            {latestTDS.toFixed(1)} ppm
          </div>
        </div>

        <div className="p-3 rounded-xl bg-gray-100">
          <div className="text-xs text-gray-500">Turbidity</div>
          <div className="text-sm font-semibold">
            {latestNTU.toFixed(1)} NTU
          </div>
        </div>
      </div>
    </motion.div>
  );
}
