import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import {
  Leaf,
  Droplets,
  Waves,
  FlaskConical,
  Sparkles,
  Clock,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  CheckCircle,
  Bookmark,
  Share2,
  Info,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { RasaProfile, DravyaResult } from "@/lib/rasaAnalysis";

interface SubstanceInsightPanelProps {
  result: DravyaResult | null;
  rasaProfile: RasaProfile;
  isVisible: boolean;
}

// Substance-specific styling
const substanceThemes: Record<string, { gradient: string; glow: string; accent: string; emoji: string }> = {
  "Nimba (Neem)": {
    gradient: "from-herbal-100 to-herbal-200",
    glow: "shadow-[0_0_60px_hsl(var(--herbal-400)/0.3)]",
    accent: "text-herbal-600",
    emoji: "🌿",
  },
  "Haritaki": {
    gradient: "from-earth-100 to-earth-200",
    glow: "shadow-[0_0_60px_hsl(var(--earth-400)/0.3)]",
    accent: "text-earth-600",
    emoji: "🍂",
  },
  "Amalaki (Amla)": {
    gradient: "from-herbal-50 to-turmeric-50",
    glow: "shadow-[0_0_60px_hsl(var(--herbal-300)/0.3)]",
    accent: "text-herbal-500",
    emoji: "🫒",
  },
  "Yashtimadhu (Licorice)": {
    gradient: "from-turmeric-50 to-turmeric-100",
    glow: "shadow-[0_0_60px_hsl(var(--turmeric-400)/0.3)]",
    accent: "text-turmeric-600",
    emoji: "🍯",
  },
  "Maricha (Black Pepper)": {
    gradient: "from-earth-200 to-earth-300",
    glow: "shadow-[0_0_60px_hsl(var(--earth-500)/0.3)]",
    accent: "text-earth-700",
    emoji: "🌶️",
  },
  "Lavanga (Clove)": {
    gradient: "from-mineral-100 to-earth-100",
    glow: "shadow-[0_0_60px_hsl(var(--mineral-300)/0.3)]",
    accent: "text-earth-600",
    emoji: "✨",
  },
  "Saindhava (Rock Salt)": {
    gradient: "from-mineral-50 to-mineral-100",
    glow: "shadow-[0_0_60px_hsl(var(--mineral-300)/0.3)]",
    accent: "text-mineral-400",
    emoji: "🧂",
  },
  "Guduchi (Giloy)": {
    gradient: "from-herbal-100 to-herbal-200",
    glow: "shadow-[0_0_60px_hsl(var(--herbal-400)/0.3)]",
    accent: "text-herbal-600",
    emoji: "🌱",
  },
};

const defaultTheme = {
  gradient: "from-secondary to-muted",
  glow: "shadow-glow",
  accent: "text-primary",
  emoji: "🔬",
};

const rasaConfig = [
  { key: "sweet", label: "Sweet", emoji: "🍯", color: "hsl(var(--rasa-sweet))" },
  { key: "sour", label: "Sour", emoji: "🍋", color: "hsl(var(--rasa-sour))" },
  { key: "salty", label: "Salty", emoji: "🧂", color: "hsl(var(--rasa-salty))" },
  { key: "bitter", label: "Bitter", emoji: "🌿", color: "hsl(var(--rasa-bitter))" },
  { key: "pungent", label: "Pungent", emoji: "🌶️", color: "hsl(var(--rasa-pungent))" },
];

const sensorInsights: Record<string, { high: string; low: string }> = {
  ph: {
    high: "Alkaline Extract → Indicates bitter/sweet compounds",
    low: "Acidic Extract → Indicates sour compounds",
  },
  tds: {
    high: "High Mineral Content → Dense substance signature",
    low: "Low Mineral Content → Light/dilute sample",
  },
  turbidity: {
    high: "Dense Extract → Rich organic matter",
    low: "Clear Solution → Processed/refined sample",
  },
};

const substanceQuotes: Record<string, string> = {
  "Nimba (Neem)": "The bitter truth of Neem – captured in data.",
  "Haritaki": "Nature's digestive guardian, revealed through sensors.",
  "Amalaki (Amla)": "The sour essence of Amla – Vitamin C crystallized.",
  "Yashtimadhu (Licorice)": "Sweet as nature intended, pure as science demands.",
  "Maricha (Black Pepper)": "The fire within pepper – measured in precision.",
  "Lavanga (Clove)": "Aromatic intensity, quantified.",
  "Saindhava (Rock Salt)": "Himalayan purity, molecularly confirmed.",
  "Guduchi (Giloy)": "The bitter shield of immunity, now visible.",
};

function getSensorInsight(sensor: string, value: number): string {
  const thresholds = {
    ph: { mid: 7 },
    tds: { mid: 800 },
    turbidity: { mid: 300 },
  };
  const threshold = thresholds[sensor as keyof typeof thresholds]?.mid || 50;
  return value >= threshold
    ? sensorInsights[sensor]?.high || ""
    : sensorInsights[sensor]?.low || "";
}

export function SubstanceInsightPanel({
  result,
  rasaProfile,
  isVisible,
}: SubstanceInsightPanelProps) {
  const [isExplanationOpen, setIsExplanationOpen] = useState(false);

  if (!result || !isVisible) return null;

  const theme = substanceThemes[result.dravyaName] || defaultTheme;
  const quote = substanceQuotes[result.dravyaName] || "Taste is chemistry in disguise.";
  const currentDate = new Date().toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // Prepare data for charts
  const radarData = Object.entries(rasaProfile).map(([key, value]) => ({
    rasa: rasaConfig.find((r) => r.key === key)?.label || key,
    value,
    fullMark: 100,
  }));

  const sensorData = [
    {
      name: "pH",
      value: result.sensorSummary.ph,
      max: 14,
      color: "hsl(var(--sensor-ph))",
      insight: getSensorInsight("ph", result.sensorSummary.ph),
    },
    {
      name: "TDS",
      value: result.sensorSummary.tds / 20, // Scale for visibility
      max: 100,
      color: "hsl(var(--sensor-tds))",
      insight: getSensorInsight("tds", result.sensorSummary.tds),
    },
    {
      name: "Turbidity",
      value: result.sensorSummary.turbidity / 10, // Scale for visibility
      max: 100,
      color: "hsl(var(--sensor-turbidity))",
      insight: getSensorInsight("turbidity", result.sensorSummary.turbidity),
    },
  ];

  // Find dominant rasa
  const dominantRasa = Object.entries(rasaProfile).reduce((a, b) =>
    a[1] > b[1] ? a : b
  );
  const dominantRasaConfig = rasaConfig.find((r) => r.key === dominantRasa[0]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`rounded-3xl overflow-hidden bg-gradient-to-br ${theme.gradient} ${theme.glow} border border-border/30`}
    >
      {/* Animated Background Glow */}
      <div className="absolute inset-0 opacity-50 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" />
      </div>

      <div className="relative p-8 lg:p-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8"
        >
          <div className="flex items-start gap-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 lg:w-20 lg:h-20 rounded-2xl bg-card/80 backdrop-blur-sm flex items-center justify-center text-3xl lg:text-4xl shadow-medium"
            >
              {theme.emoji}
            </motion.div>
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="flex items-center gap-2 mb-1"
              >
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Identified
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {currentDate}
                </span>
              </motion.div>
              <h2 className={`text-2xl lg:text-3xl font-serif font-bold ${theme.accent}`}>
                Dravya Profile: {result.dravyaName.split(" ")[0]}
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Identified via real-time sensory signature
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Bookmark className="w-4 h-4" />
              <span className="hidden sm:inline">Save</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Taste Radar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Taste Profile Signature
              </h3>
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: dominantRasaConfig?.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {dominantRasaConfig?.emoji} {dominantRasaConfig?.label} Dominant
                </span>
              </div>
            </div>

            <div className="h-64 lg:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                  <PolarGrid
                    stroke="hsl(var(--border))"
                    strokeOpacity={0.5}
                  />
                  <PolarAngleAxis
                    dataKey="rasa"
                    tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                    tickCount={5}
                  />
                  <Radar
                    name="Taste Intensity"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Rasa Legend */}
            <div className="grid grid-cols-5 gap-2 mt-4">
              {rasaConfig.map((rasa) => (
                <div
                  key={rasa.key}
                  className="flex flex-col items-center text-center p-2 rounded-lg bg-background/50"
                >
                  <span className="text-lg mb-1">{rasa.emoji}</span>
                  <span className="text-xs text-muted-foreground">{rasa.label}</span>
                  <span className="text-sm font-semibold" style={{ color: rasa.color }}>
                    {rasaProfile[rasa.key as keyof RasaProfile]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Sensor Data */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-primary" />
                Sensor Signature
              </h3>
              <span className="text-xs text-muted-foreground">Raw readings with insights</span>
            </div>

            {/* Sensor Cards */}
            <div className="space-y-4">
              {[
                {
                  label: "pH Level",
                  value: result.sensorSummary.ph.toFixed(1),
                  unit: "",
                  icon: Droplets,
                  color: "sensor-ph",
                  progress: (result.sensorSummary.ph / 14) * 100,
                  insight: getSensorInsight("ph", result.sensorSummary.ph),
                },
                {
                  label: "TDS",
                  value: result.sensorSummary.tds.toFixed(0),
                  unit: "ppm",
                  icon: Waves,
                  color: "sensor-tds",
                  progress: (result.sensorSummary.tds / 2000) * 100,
                  insight: getSensorInsight("tds", result.sensorSummary.tds),
                },
                {
                  label: "Turbidity",
                  value: result.sensorSummary.turbidity.toFixed(0),
                  unit: "NTU",
                  icon: FlaskConical,
                  color: "sensor-turbidity",
                  progress: (result.sensorSummary.turbidity / 1000) * 100,
                  insight: getSensorInsight("turbidity", result.sensorSummary.turbidity),
                },
              ].map((sensor, index) => (
                <motion.div
                  key={sensor.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="bg-background/50 rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-${sensor.color}/10 flex items-center justify-center`}>
                        <sensor.icon className={`w-5 h-5 text-${sensor.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{sensor.label}</p>
                        <p className="text-xs text-muted-foreground">{sensor.insight}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xl font-bold text-${sensor.color}`}>
                        {sensor.value}
                        <span className="text-sm font-normal text-muted-foreground ml-1">
                          {sensor.unit}
                        </span>
                      </p>
                    </div>
                  </div>
                  <Progress value={sensor.progress} className="h-2" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Confidence Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-card/60 backdrop-blur-sm rounded-2xl p-6 border border-border/30"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Classification Confidence</p>
                <p className="text-2xl font-bold text-foreground">{result.confidence}%</p>
              </div>
            </div>
            <div className="flex-1 lg:max-w-md">
              <Progress value={result.confidence} className="h-3" />
              <p className="text-xs text-muted-foreground mt-2 text-right">
                {result.confidence >= 80 ? "High confidence match" : result.confidence >= 60 ? "Moderate confidence" : "Low confidence - verify manually"}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Why This Match - Expandable Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6"
        >
          <Collapsible open={isExplanationOpen} onOpenChange={setIsExplanationOpen}>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className="w-full justify-between bg-card/60 backdrop-blur-sm rounded-xl p-4 h-auto border border-border/30 hover:bg-card/80"
              >
                <span className="flex items-center gap-2 text-foreground">
                  <Info className="w-4 h-4 text-primary" />
                  Why This Match?
                </span>
                {isExplanationOpen ? (
                  <ChevronUp className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                )}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-card/40 backdrop-blur-sm rounded-b-xl p-6 border-x border-b border-border/30 -mt-2"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-background/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-4 h-4 text-sensor-ph" />
                      <span className="text-sm font-medium">pH Analysis</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {result.sensorSummary.ph >= 7
                        ? `Alkaline reading (${result.sensorSummary.ph.toFixed(1)}) matches bitter compound profiles`
                        : `Acidic reading (${result.sensorSummary.ph.toFixed(1)}) indicates sour compounds`}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-background/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Waves className="w-4 h-4 text-sensor-tds" />
                      <span className="text-sm font-medium">TDS Signature</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {result.sensorSummary.tds >= 800
                        ? `High mineral content (${result.sensorSummary.tds} ppm) matches ${result.dravyaName} database profile`
                        : `Moderate TDS (${result.sensorSummary.tds} ppm) aligns with expected range`}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-background/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FlaskConical className="w-4 h-4 text-sensor-turbidity" />
                      <span className="text-sm font-medium">Turbidity Match</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {result.sensorSummary.turbidity >= 300
                        ? `Dense extract (${result.sensorSummary.turbidity} NTU) indicates rich organic content`
                        : `Clarity level (${result.sensorSummary.turbidity} NTU) matches processed sample profile`}
                    </p>
                  </div>
                </div>
                <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/10">
                  <p className="text-sm text-foreground">
                    <strong>Matching Algorithm:</strong> The system compared your sample's Rasa profile against {Object.keys(substanceThemes).length}+ reference profiles using Euclidean distance calculation, achieving a {result.confidence}% similarity score with {result.dravyaName}.
                  </p>
                </div>
              </motion.div>
            </CollapsibleContent>
          </Collapsible>
        </motion.div>

        {/* Quote Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center"
        >
          <p className="text-sm italic text-muted-foreground">
            "{quote}"
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
