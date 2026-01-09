import { motion } from "framer-motion";
import { Beaker, BarChart3, Brain, Sparkles, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: Beaker,
    title: "Collect Sensor Data",
    label: "Data Collection",
    description: "E-Tongue sensors measure pH, TDS, and turbidity of the sample in real-time",
    color: "from-sensor-ph to-herbal-400",
  },
  {
    icon: BarChart3,
    title: "Analyze Taste Profile",
    label: "Rasa Mapping",
    description: "Sensor values are converted to traditional Ayurvedic taste (Rasa) intensities",
    color: "from-herbal-400 to-turmeric-400",
  },
  {
    icon: Brain,
    title: "Compare with Database",
    label: "Pattern Matching",
    description: "The taste profile is matched against known Dravya signatures in our database",
    color: "from-turmeric-400 to-mineral-300",
  },
  {
    icon: Sparkles,
    title: "Identify Dravya",
    label: "Substance Match",
    description: "The closest matching Ayurvedic substance is identified with confidence score",
    color: "from-mineral-300 to-primary",
  },
];

export function HowWeIdentify() {
  return (
    <section className="py-20 px-4 bg-secondary/30 relative overflow-hidden">
      {/* Background elements */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-herbal-100 opacity-30 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-turmeric-100 opacity-40 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-card border border-border mb-6"
          >
            <Brain className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              The Process
            </span>
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            How We{" "}
            <span className="text-gradient">Identify</span> a Dravya
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From sensor readings to substance identification in four intelligent steps
          </p>
        </motion.div>

        {/* Timeline / Steps */}
        <div className="relative">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-sensor-ph via-turmeric-400 to-primary rounded-full" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Step number */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: index * 0.15 + 0.3 }}
                  className="relative z-10 mb-6"
                >
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-medium`}>
                    <step.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <motion.div
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-card border-2 border-border flex items-center justify-center text-sm font-bold text-foreground shadow-soft"
                    whileHover={{ scale: 1.1 }}
                  >
                    {index + 1}
                  </motion.div>
                </motion.div>

                {/* Step content */}
                <motion.div
                  whileHover={{ y: -5 }}
                  className="warm-card p-6 text-center h-full"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground mb-3">
                    {step.label}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>

                {/* Arrow connector for mobile/tablet */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.5 }}
                    className="hidden md:flex lg:hidden absolute -bottom-4 left-1/2 -translate-x-1/2 text-muted-foreground"
                  >
                    <ChevronRight className="w-6 h-6 rotate-90" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Analysis completes in under 3 seconds</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
