import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Sparkles, CheckCircle, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface DravyaResult {
  dravyaName: string;
  dominantRasa: string;
  confidence: number;
  sensorSummary: {
    ph: number;
    tds: number;
    turbidity: number;
  };
}

interface DravyaResultCardProps {
  result: DravyaResult | null;
  isAnalyzing: boolean;
}

const rasaColors: Record<string, string> = {
  Sweet: "bg-rasa-sweet",
  Sour: "bg-rasa-sour",
  Salty: "bg-rasa-salty",
  Bitter: "bg-rasa-bitter",
  Pungent: "bg-rasa-pungent",
};

const rasaEmojis: Record<string, string> = {
  Sweet: "🍯",
  Sour: "🍋",
  Salty: "🧂",
  Bitter: "🌿",
  Pungent: "🌶️",
};

export function DravyaResultCard({ result, isAnalyzing }: DravyaResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-card rounded-3xl p-8 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-herbal-100/50 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-serif font-bold text-foreground">
              Detected Dravya
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              AI-powered substance identification
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
            <Leaf className="w-6 h-6 text-primary" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isAnalyzing ? (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-12"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border-4 border-herbal-100 border-t-primary mb-4"
              />
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex items-center gap-2 text-muted-foreground"
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="font-medium">Analyzing...</span>
              </motion.div>
              <p className="text-sm text-muted-foreground mt-2">
                Processing sensor data
              </p>
            </motion.div>
          ) : result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Dominant Rasa */}
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50"
              >
                <div
                  className={`w-14 h-14 rounded-xl ${
                    rasaColors[result.dominantRasa] || "bg-primary"
                  } flex items-center justify-center text-2xl shadow-medium`}
                >
                  {rasaEmojis[result.dominantRasa] || "🍃"}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                    Dominant Rasa
                  </div>
                  <div className="text-2xl font-serif font-bold text-foreground">
                    {result.dominantRasa}
                  </div>
                </div>
              </motion.div>

              {/* Dravya Name */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 p-4 rounded-2xl border border-border bg-card"
              >
                <Sparkles className="w-6 h-6 text-accent" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                    Predicted Dravya
                  </div>
                  <div className="text-xl font-serif font-bold text-foreground">
                    {result.dravyaName}
                  </div>
                </div>
              </motion.div>

              {/* Confidence Indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">
                    Confidence Level
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {result.confidence}%
                  </span>
                </div>
                <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${result.confidence}%` }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full"
                  />
                </div>
              </motion.div>

              {/* Sensor Summary */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-3 gap-3"
              >
                {[
                  { label: "pH", value: result.sensorSummary.ph, color: "sensor-ph" },
                  { label: "TDS", value: `${result.sensorSummary.tds} ppm`, color: "sensor-tds" },
                  { label: "Turbidity", value: `${result.sensorSummary.turbidity} NTU`, color: "sensor-turbidity" },
                ].map((sensor, index) => (
                  <motion.div
                    key={sensor.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-center p-3 rounded-xl bg-muted/30"
                  >
                    <div className={`w-2 h-2 rounded-full bg-${sensor.color} mx-auto mb-2`} />
                    <div className="text-xs text-muted-foreground">{sensor.label}</div>
                    <div className="text-sm font-semibold text-foreground">
                      {sensor.value}
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Status Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-accent/10 text-accent"
              >
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Result Ready</span>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <Leaf className="w-10 h-10 text-muted-foreground/50" />
              </div>
              <p className="text-muted-foreground">
                Enter sensor values and click "Predict" to analyze
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
