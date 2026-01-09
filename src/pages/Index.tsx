// ================= IMPORTS =================
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { HeroSection } from "@/components/HeroSection";
import { WhatIsETongue } from "@/components/WhatIsETongue";
import { ModeSelector } from "@/components/ModeSelector";
import { SensorInputPanel } from "@/components/SensorInputPanel";
import { RasaRadarChart } from "@/components/RasaRadarChart";
import { TrendLineChart } from "@/components/TrendLineChart";
import { DravyaResultCard } from "@/components/DravyaResultCard";
import { SubstanceInsightPanel } from "@/components/SubstanceInsightPanel";
import { TasteProfileEntry } from "@/components/TasteProfileEntry";
import { HowWeIdentify } from "@/components/HowWeIdentify";
import { LearnMore } from "@/components/LearnMore";
import { FeedbackLogger } from "@/components/FeedbackLogger";

import { calculateRasaProfile, referenceProfiles, DravyaResult } from "@/lib/rasaAnalysis";

import { Leaf, ChevronDown } from "lucide-react";


// ================= TYPES =================
type Mode = "user" | "live";

interface SensorValues {
  ph: number;
  tds: number;
  turbidity: number;
}

interface TrendData {
  ph: number[];
  tds: number[];
  turbidity: number[];
  timestamps: string[];
}

interface PredictionResult {
  taste: string;
  dravya: string;
  confidence: number;
}



// ================= COMPONENT =================
const Index = () => {

  // ================= STATE =================
  const [showDashboard, setShowDashboard] = useState(false);
  const [mode, setMode] = useState<Mode>("user");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const [sensorValues, setSensorValues] = useState<SensorValues>({
    ph: 7.0,
    tds: 500,
    turbidity: 150,
  });

  const [rasaProfile, setRasaProfile] = useState({
    sweet: 50,
    sour: 30,
    salty: 40,
    bitter: 35,
    pungent: 25,
  });

  const [dravyaResult, setDravyaResult] = useState<DravyaResult | null>(null);

  const [trendData, setTrendData] = useState<TrendData>({
    ph: [],
    tds: [],
    turbidity: [],
    timestamps: [],
  });

  const dashboardRef = useRef<HTMLDivElement>(null);



  // ================= SCROLL =================
  const scrollToDashboard = useCallback(() => {
    setShowDashboard(true);
    setTimeout(() => {
      dashboardRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);



  // ================= LIVE FETCH FROM ARDUINO NODE SERVER =================
  useEffect(() => {
    if (mode !== "live") return;

    const interval = setInterval(async () => {

      try {
        const res = await fetch("http://localhost:5001/data");
        const live = await res.json();

        setSensorValues({
          ph: Number(live.ph) || 0,
          tds: Number(live.tds) || 0,
          turbidity: Number(live.turbidity) || 0,
        });

      } catch (err) {
        console.log("Arduino API not reachable");
      }

    }, 2000);   // 2 second refresh

    return () => clearInterval(interval);

  }, [mode]);



  // ================= UPDATE GRAPH DATA =================
  useEffect(() => {

    setTrendData(prev => {
      const nextTime = `${prev.timestamps.length * 2}s`;

      return {
        ph: [...prev.ph.slice(-19), sensorValues.ph],
        tds: [...prev.tds.slice(-19), sensorValues.tds],
        turbidity: [...prev.turbidity.slice(-19), sensorValues.turbidity],
        timestamps: [...prev.timestamps.slice(-19), nextTime],
      };
    });

  }, [sensorValues]);



  // ================= RASA MAP =================
  const rasaMap = {
    Neem: { sweet: 0, sour: 0, salty: 0, bitter: 100, pungent: 0 },
    RockSalt: { sweet: 0, sour: 0, salty: 100, bitter: 0, pungent: 0 },
    Turmeric: { sweet: 0, sour: 0, salty: 0, bitter: 70, pungent: 30 },
    Amla: { sweet: 20, sour: 80, salty: 0, bitter: 0, pungent: 0 },
    Haritaki: { sweet: 10, sour: 20, salty: 0, bitter: 60, pungent: 10 },
    Tulsi: { sweet: 0, sour: 0, salty: 0, bitter: 40, pungent: 60 },
  };



  // ================= ML PREDICTION =================
  const handlePredict = async () => {
    try {
      setIsAnalyzing(true);
      setDravyaResult(null);

      const res = await fetch(
        `http://localhost:8000/predict?pH=${sensorValues.ph}&TDS=${sensorValues.tds}&Turbidity=${sensorValues.turbidity}`
      );

      const data: PredictionResult = await res.json();

      const mapped: DravyaResult = {
        dravyaName: data.dravya,
        dominantRasa: data.taste,
        confidence: data.confidence,
        sensorSummary: sensorValues,
      };

      setDravyaResult(mapped);

      if (data.dravya in rasaMap) {
        setRasaProfile(rasaMap[data.dravya as keyof typeof rasaMap]);
      } else {
        setRasaProfile(calculateRasaProfile(sensorValues));
      }

    } catch {
      alert("Prediction backend not running");
    } finally {
      setIsAnalyzing(false);
    }
  };



  // ================= UI VIEW =================
  return (
    <div className="min-h-screen bg-background">

      {/* NAVBAR */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b"
      >
        <div className="container mx-auto h-16 px-4 flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-serif font-bold text-lg">E-Tongue</span>
        </div>
      </motion.nav>


      <HeroSection onStartAnalysis={scrollToDashboard} />
      <WhatIsETongue />


      {/* DASHBOARD */}
      <AnimatePresence>
        {showDashboard && (
          <motion.div
            ref={dashboardRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 px-4 bg-secondary/20"
          >

            <div className="container mx-auto max-w-7xl">

              <ModeSelector mode={mode} onModeChange={setMode} />

              <div className="grid lg:grid-cols-12 gap-8">

                <div className="lg:col-span-5">
                  <SensorInputPanel
                    values={sensorValues}
                    onChange={setSensorValues}
                    onPredict={handlePredict}
                    isAnalyzing={isAnalyzing}
                  />
                </div>

                <div className="lg:col-span-7">
                  <RasaRadarChart
                    sampleProfile={rasaProfile}
                    referenceProfile={referenceProfiles.tridosha}
                    isVisible
                    liveUpdate
                  />
                </div>
              </div>


              {dravyaResult && (
                <SubstanceInsightPanel
                  result={dravyaResult}
                  rasaProfile={rasaProfile}
                  isVisible
                />
              )}


              <div className="mt-8 grid lg:grid-cols-2 gap-8">
                <DravyaResultCard result={dravyaResult} isAnalyzing={isAnalyzing} />
                <TrendLineChart data={trendData} isLiveMode={mode === "live"} />
              </div>

              <div className="mt-8 grid lg:grid-cols-2 gap-8">
                <TasteProfileEntry values={rasaProfile} onChange={setRasaProfile} />
                <FeedbackLogger />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>


      <HowWeIdentify />
      <LearnMore />

      {!showDashboard && (
        <motion.button
          onClick={scrollToDashboard}
          className="fixed bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown />
        </motion.button>
      )}

    </div>
  );
};

export default Index;
