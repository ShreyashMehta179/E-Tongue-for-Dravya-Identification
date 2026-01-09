import { useState } from "react";
import { SensorInputPanel } from "../SensorInputPanel";
import { predictModel } from "@/lib/modelApi";

export default function SensorPanelContainer() {
  const [values, setValues] = useState({
    ph: 7,
    tds: 300,
    turbidity: 10,
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    taste: string;
    dravya: string;
    confidence: number;
  } | null>(null);

  const handlePredict = async () => {
    try {
      setIsAnalyzing(true);

      const data = await predictModel(
        values.ph,
        values.tds,
        values.turbidity
      );

      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Prediction failed. Make sure backend is running.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <SensorInputPanel
        values={values}
        onChange={setValues}
        onPredict={handlePredict}
        isAnalyzing={isAnalyzing}
      />

      {/* Result Panel */}
      <div className="glass-card rounded-3xl p-8">
        <h2 className="text-2xl font-serif font-bold">Prediction Result</h2>

        {result ? (
          <div className="mt-6 space-y-3">
            <p>Dominant Rasa: <b>{result.taste}</b></p>
            <p>Predicted Dravya: <b>{result.dravya}</b></p>
            <p>Confidence: <b>{result.confidence}%</b></p>
          </div>
        ) : (
          <p className="mt-6 text-muted-foreground">
            Run a prediction to see results.
          </p>
        )}
      </div>
    </div>
  );
}
