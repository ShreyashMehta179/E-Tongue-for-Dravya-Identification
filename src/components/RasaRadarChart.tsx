import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

interface RasaProfile {
  sweet: number;
  sour: number;
  salty: number;
  bitter: number;
  pungent: number;
}

interface RasaRadarChartProps {
  sampleProfile: RasaProfile;
  referenceProfile?: RasaProfile;
  isVisible: boolean;
  liveUpdate?: boolean;
}

const defaultReference: RasaProfile = {
  sweet: 50,
  sour: 40,
  salty: 30,
  bitter: 45,
  pungent: 35,
};

export function RasaRadarChart({
  sampleProfile,
  referenceProfile = defaultReference,
  isVisible,
  liveUpdate = false,
}: RasaRadarChartProps) {
  const labels = ["Sweet", "Sour", "Salty", "Bitter", "Pungent"];

  const data = {
    labels,
    datasets: [
      {
        label: "Sample Profile",
        data: [
          sampleProfile.sweet,
          sampleProfile.sour,
          sampleProfile.salty,
          sampleProfile.bitter,
          sampleProfile.pungent,
        ],
        backgroundColor: "hsla(168, 65%, 32%, 0.25)",
        borderColor: "hsl(168, 65%, 32%)",
        borderWidth: 3,
        pointBackgroundColor: "hsl(168, 65%, 32%)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: "Reference Profile",
        data: [
          referenceProfile.sweet,
          referenceProfile.sour,
          referenceProfile.salty,
          referenceProfile.bitter,
          referenceProfile.pungent,
        ],
        backgroundColor: "hsla(155, 70%, 45%, 0.15)",
        borderColor: "hsl(155, 70%, 45%)",
        borderWidth: 2,
        borderDash: [5, 5],
        pointBackgroundColor: "hsl(155, 70%, 45%)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: "circle",
          font: {
            family: "'Inter', sans-serif",
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: "hsl(0, 0%, 100%)",
        titleColor: "hsl(160, 25%, 15%)",
        bodyColor: "hsl(160, 25%, 15%)",
        borderColor: "hsl(145, 20%, 88%)",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 12,
        titleFont: {
          family: "'Inter', sans-serif",
          size: 14,
          weight: "bold" as const,
        },
        bodyFont: {
          family: "'Inter', sans-serif",
          size: 12,
        },
        callbacks: {
          label: function (context: any) {
            return `${context.dataset.label}: ${context.raw}%`;
          },
        },
      },
    },
    scales: {
      r: {
        min: 0,
        max: 100,
        beginAtZero: true,
        angleLines: {
          color: "hsl(145, 20%, 88%)",
          lineWidth: 1,
        },
        grid: {
          color: "hsl(145, 20%, 90%)",
          lineWidth: 1,
        },
        pointLabels: {
          font: {
            family: "'Inter', sans-serif",
            size: 13,
            weight: 500,
          },
          color: "hsl(160, 25%, 25%)",
        },
        ticks: {
          stepSize: 20,
          backdropColor: "transparent",
          font: {
            size: 10,
          },
          color: "hsl(160, 15%, 45%)",
        },
      },
    },
    animation: {
      duration: liveUpdate ? 300 : 1000,
      easing: "easeOutQuart" as const,
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.9 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-card rounded-3xl p-8 h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-serif font-bold text-foreground">
            Taste Profile Visualization
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {liveUpdate ? "Real-time sensor data analysis" : "Interactive radar visualization of detected rasas"}
          </p>
        </div>
        {liveUpdate && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent text-xs font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Live
          </motion.div>
        )}
        {!liveUpdate && (
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center"
          >
            <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent" />
          </motion.div>
        )}
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center">
        <div className="w-full max-w-md aspect-square">
          <Radar data={data} options={options} />
        </div>
      </div>

      {/* Rasa Legend with colors */}
      <div className="grid grid-cols-5 gap-2 mt-6">
        {labels.map((label, index) => {
          const colors = [
            "bg-rasa-sweet",
            "bg-rasa-sour",
            "bg-rasa-salty",
            "bg-rasa-bitter",
            "bg-rasa-pungent",
          ];
          const values = [
            sampleProfile.sweet,
            sampleProfile.sour,
            sampleProfile.salty,
            sampleProfile.bitter,
            sampleProfile.pungent,
          ];
          return (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="text-center"
            >
              <div
                className={`w-3 h-3 rounded-full mx-auto mb-1 ${colors[index]}`}
              />
              <div className="text-xs font-medium text-foreground">{label}</div>
              <div className="text-xs text-muted-foreground">{values[index]}%</div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
