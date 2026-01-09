import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Download, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

export function FeedbackLogger() {
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!feedback.trim()) return;
    // Store locally
    const logs = JSON.parse(localStorage.getItem("etongue-feedback") || "[]");
    logs.push({ text: feedback, timestamp: new Date().toISOString() });
    localStorage.setItem("etongue-feedback", JSON.stringify(logs));
    
    setSubmitted(true);
    toast({ title: "Feedback saved!", description: "Thank you for your input." });
    setTimeout(() => { setFeedback(""); setSubmitted(false); }, 2000);
  };

  const handleExport = () => {
    const logs = localStorage.getItem("etongue-feedback") || "[]";
    const blob = new Blob([logs], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "etongue-feedback.json";
    a.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="warm-card p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-turmeric-50 flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold text-foreground">Feedback</h3>
            <p className="text-sm text-muted-foreground">Correct predictions or share notes</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport}>
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      <Textarea
        placeholder="This sample tasted like... or correct the prediction here"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        className="min-h-[100px] mb-4 bg-muted/30 border-border focus:border-primary"
      />

      <Button onClick={handleSubmit} disabled={!feedback.trim() || submitted} className="w-full">
        {submitted ? <><CheckCircle className="w-4 h-4 mr-2" /> Saved!</> : <><Send className="w-4 h-4 mr-2" /> Submit Feedback</>}
      </Button>
    </motion.div>
  );
}
