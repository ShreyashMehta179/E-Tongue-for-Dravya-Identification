import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Sparkles } from "lucide-react";
import type { RasaProfile } from "@/lib/rasaAnalysis";

interface TasteProfileEntryProps {
  values: RasaProfile;
  onChange: (values: RasaProfile) => void;
}

const rasaConfig = [
  { key: "sweet" as const, label: "Sweet (Madhura)", emoji: "🍯", color: "bg-rasa-sweet" },
  { key: "sour" as const, label: "Sour (Amla)", emoji: "🍋", color: "bg-rasa-sour" },
  { key: "salty" as const, label: "Salty (Lavana)", emoji: "🧂", color: "bg-rasa-salty" },
  { key: "bitter" as const, label: "Bitter (Tikta)", emoji: "🌿", color: "bg-rasa-bitter" },
  { key: "pungent" as const, label: "Pungent (Katu)", emoji: "🌶️", color: "bg-rasa-pungent" },
];

function getFlavorLabel(profile: RasaProfile): string {
  const entries = Object.entries(profile) as [keyof RasaProfile, number][];
  const [dominant, value] = entries.reduce((max, curr) => 
    curr[1] > max[1] ? curr : max
  );

  const rasaNames: Record<keyof RasaProfile, string> = {
    sweet: "Sweet",
    sour: "Sour",
    salty: "Salty",
    bitter: "Bitter",
    pungent: "Pungent",
  };

  if (value > 70) return `Predominantly ${rasaNames[dominant]}`;
  if (value > 50) return `${rasaNames[dominant]}-Forward Blend`;
  return "Balanced Multi-Rasa Profile";
}

export function TasteProfileEntry({ values, onChange }: TasteProfileEntryProps) {
  const [flavorLabel, setFlavorLabel] = useState("");

  useEffect(() => {
    setFlavorLabel(getFlavorLabel(values));
  }, [values]);

  const handleChange = (key: keyof RasaProfile, value: number) => {
    onChange({ ...values, [key]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="warm-card p-8 rounded-3xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-serif font-bold text-foreground">
            Taste Profile Entry
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Manually adjust Rasa intensities (0–100)
          </p>
        </div>

        <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
          <Palette className="w-6 h-6 text-primary" />
        </div>
      </div>

      {/* Slider List */}
      <div className="space-y-6">
        {rasaConfig.map((rasa, index) => (
          <motion.div
            key={rasa.key}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            {/* Label Row */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-xl">{rasa.emoji}</span>
                <span className="text-sm font-medium text-foreground">
                  {rasa.label}
                </span>
              </div>

              <motion.span
                key={values[rasa.key]}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                className="text-lg font-bold"
              >
                {values[rasa.key]}
              </motion.span>
            </div>

            {/* Progress Bar + Slider */}
            <div className="relative">
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${rasa.color}`}
                  initial={false}
                  animate={{ width: `${values[rasa.key]}%` }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                />
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={values[rasa.key]}
                onChange={(e) => handleChange(rasa.key, parseInt(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Auto-generated Flavor Label */}
      <AnimatePresence mode="wait">
        <motion.div
          key={flavorLabel}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="mt-8 p-4 rounded-2xl bg-gradient-to-r from-herbal-50 to-turmeric-50 border border-border/50"
        >
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-accent" />
            <div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                Flavor Profile
              </span>
              <p className="text-base font-serif font-bold">
                {flavorLabel}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
