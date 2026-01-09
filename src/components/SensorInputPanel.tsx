import { useState } from "react";
import { motion } from "framer-motion";
import { FlaskConical, Droplets, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SensorValues {
  ph: number;
  tds: number;
  turbidity: number;
}

interface SensorInputPanelProps {
  values: SensorValues;
  onChange: (values: SensorValues) => void;
  onPredict: () => void;
  isAnalyzing: boolean;
}

const sensorConfig = [
  {
    key: "ph" as const,
    label: "pH Level",
    icon: FlaskConical,
    min: 0,
    max: 14,
    step: 0.1,
    unit: "",
  },
  {
    key: "tds" as const,
    label: "TDS (Total Dissolved Solids)",
    icon: Droplets,
    min: 0,
    max: 2000,
    step: 10,
    unit: "ppm",
  },
  {
    key: "turbidity" as const,
    label: "Turbidity",
    icon: Eye,
    min: 0,
    max: 1000,
    step: 1,
    unit: "NTU",
  },
];

export function SensorInputPanel({
  values,
  onChange,
  onPredict,
  isAnalyzing,
}: SensorInputPanelProps) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (key: keyof SensorValues, value: number) => {
    onChange({ ...values, [key]: value });
  };

  // 👇 FIXED — clamps progress to 0–100%
  const getProgress = (key: keyof SensorValues, value: number) => {
    const cfg = sensorConfig.find(s => s.key === key);
    if (!cfg) return 0;

    const pct = ((value - cfg.min) / (cfg.max - cfg.min)) * 100;

    return Math.min(100, Math.max(0, pct));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-3xl p-8"
    >
      {/* Header */}
      <div className="flex justify-between mb-8">
        <h2 className="text-2xl font-bold">Sensor Input Panel</h2>

        <motion.div
          animate={{ rotate: isAnalyzing ? 360 : 0 }}
          transition={{ duration: 2, repeat: isAnalyzing ? Infinity : 0 }}
          className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center"
        >
          <FlaskConical className="w-6 h-6 text-primary" />
        </motion.div>
      </div>

      {/* Sliders */}
      <div className="space-y-6">
        {sensorConfig.map((sensor) => (
          <div key={sensor.key}>
            <div className="flex justify-between mb-2">
              <label>{sensor.label}</label>
              <span>{values[sensor.key]} {sensor.unit}</span>
            </div>

            <div className="relative">
              {/* 👇 FIXED — overflow-hidden keeps bar inside */}
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-2 bg-primary rounded-full"
                  style={{ width: `${getProgress(sensor.key, values[sensor.key])}%` }}
                />
              </div>

              <input
                type="range"
                className="absolute inset-0 opacity-0 cursor-pointer"
                min={sensor.min}
                max={sensor.max}
                step={sensor.step}
                value={values[sensor.key]}
                onChange={(e) =>
                  handleChange(sensor.key, parseFloat(e.target.value))
                }
              />
            </div>
          </div>
        ))}
      </div>

      {/* Predict Button */}
      <Button
        className="w-full mt-8"
        size="lg"
        onClick={onPredict}
        disabled={isAnalyzing}
      >
        {isAnalyzing ? "Analyzing…" : "Predict Taste & Dravya"}
      </Button>
    </motion.div>
  );
}
