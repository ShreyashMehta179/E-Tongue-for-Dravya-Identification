import { motion } from "framer-motion";
import { BookOpen, FlaskConical, Droplets, Eye, Leaf, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const researchTopics = [
  {
    id: "ph-science",
    icon: FlaskConical,
    title: "The Science of pH Measurement",
    content: `pH is a measure of hydrogen ion concentration, indicating how acidic or alkaline a substance is. In Ayurveda, sour (Amla) taste correlates with acidic pH values, while sweet and bitter tastes often appear in neutral to alkaline samples.

The E-Tongue uses a precision pH sensor with ±0.01 accuracy to detect subtle variations that influence taste perception. This helps identify herbs like Amalaki (high acidity) vs Yashtimadhu (neutral/alkaline).`,
    color: "text-sensor-ph",
    bg: "bg-mineral-50",
  },
  {
    id: "tds-relevance",
    icon: Droplets,
    title: "Understanding TDS in Taste Analysis",
    content: `Total Dissolved Solids (TDS) measures the concentration of dissolved minerals, salts, and organic compounds. High TDS often indicates salty (Lavana) or mineral-rich substances like Saindhava (rock salt).

In Ayurvedic pharmacology, mineral content significantly affects the therapeutic properties of a Dravya. Our sensors can detect TDS from 0-2000 ppm with high precision.`,
    color: "text-sensor-tds",
    bg: "bg-herbal-50",
  },
  {
    id: "turbidity-meaning",
    icon: Eye,
    title: "Turbidity and Bitter Compounds",
    content: `Turbidity measures the cloudiness caused by suspended particles. Many bitter (Tikta) herbs like Nimba (neem) and Guduchi show higher turbidity due to their alkaloid and tannin content.

This optical measurement provides crucial data for identifying herbs with strong therapeutic properties, as bitterness often correlates with detoxifying and antimicrobial effects in Ayurveda.`,
    color: "text-sensor-turbidity",
    bg: "bg-turmeric-50",
  },
  {
    id: "rasa-theory",
    icon: Leaf,
    title: "Ayurvedic Rasa Theory",
    content: `Ayurveda describes six primary tastes (Shadrasas): Sweet (Madhura), Sour (Amla), Salty (Lavana), Bitter (Tikta), Pungent (Katu), and Astringent (Kashaya).

Each Rasa has specific effects on the doshas (Vata, Pitta, Kapha) and is crucial for determining the therapeutic use of medicinal plants. The E-Tongue currently analyzes five primary Rasas with plans to include all six.`,
    color: "text-primary",
    bg: "bg-herbal-50",
  },
  {
    id: "calibration",
    icon: Sparkles,
    title: "Sensor Calibration Guide",
    content: `For accurate readings, the E-Tongue sensors should be calibrated regularly:

• pH Sensor: Calibrate with pH 4.0 and 7.0 buffer solutions before each session
• TDS Sensor: Use a 500 ppm calibration solution monthly
• Turbidity: Clean the sensor lens and use distilled water as baseline

Proper calibration ensures reliable Dravya identification with confidence levels above 90%.`,
    color: "text-accent",
    bg: "bg-turmeric-50",
  },
];

export function LearnMore() {
  return (
    <section className="py-20 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-secondary border border-border mb-6"
          >
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Research & Documentation
            </span>
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Learn{" "}
            <span className="text-gradient">More</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dive deeper into the science behind electronic taste detection and Ayurvedic principles
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {researchTopics.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <AccordionItem
                  value={topic.id}
                  className="warm-card border-none overflow-hidden"
                >
                  <AccordionTrigger className="px-6 py-5 hover:no-underline group">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl ${topic.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <topic.icon className={`w-6 h-6 ${topic.color}`} />
                      </div>
                      <span className="text-left font-serif font-bold text-foreground text-lg">
                        {topic.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <div className="pl-16 text-muted-foreground leading-relaxed whitespace-pre-line">
                      {topic.content}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
