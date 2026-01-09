import { motion } from "framer-motion";
import { User, Wifi } from "lucide-react";

type Mode = "user" | "live";

interface ModeSelectorProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

export function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center mb-8"
    >
      <div className="relative inline-flex bg-secondary rounded-2xl p-1.5 shadow-soft">
        {/* Animated background indicator */}
        <motion.div
          className="absolute top-1.5 bottom-1.5 rounded-xl bg-card shadow-medium"
          initial={false}
          animate={{
            left: mode === "user" ? "6px" : "50%",
            right: mode === "live" ? "6px" : "50%",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />

        {/* User Mode Button */}
        <button
          onClick={() => onModeChange("user")}
          className={`relative z-10 flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors duration-300 ${
            mode === "user"
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <User className="w-5 h-5" />
          <span>User Mode</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
            Manual
          </span>
        </button>

        {/* Live Mode Button */}
        <button
          onClick={() => onModeChange("live")}
          className={`relative z-10 flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors duration-300 ${
            mode === "live"
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Wifi className="w-5 h-5" />
          <span>Live Mode</span>
          {mode === "live" && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-accent text-accent-foreground"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-foreground animate-pulse" />
              ESP32
            </motion.span>
          )}
          {mode !== "live" && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
              Real-Time
            </span>
          )}
        </button>
      </div>
    </motion.div>
  );
}
