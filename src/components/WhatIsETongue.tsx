import { motion } from "framer-motion";
import { Cpu, Droplets, Activity, Zap, Waves, FlaskConical } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Electronic Sensors",
    description: "Mimics human taste buds using specialized electrochemical sensors",
    color: "text-primary",
    bg: "bg-herbal-50",
  },
  {
    icon: Droplets,
    title: "pH Analysis",
    description: "Measures acidity/alkalinity levels to detect sour and acidic compounds",
    color: "text-sensor-ph",
    bg: "bg-mineral-50",
  },
  {
    icon: Waves,
    title: "TDS Detection",
    description: "Total Dissolved Solids reveal mineral content and saltiness",
    color: "text-sensor-tds",
    bg: "bg-herbal-50",
  },
  {
    icon: Activity,
    title: "Turbidity Sensing",
    description: "Cloudiness measurement indicates organic compounds and bitterness",
    color: "text-sensor-turbidity",
    bg: "bg-turmeric-50",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function WhatIsETongue() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 leaf-pattern opacity-30" />
      <motion.div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-turmeric-100 opacity-40 blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-secondary border border-border mb-6"
          >
            <Zap className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-muted-foreground">
              Understanding the Technology
            </span>
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6">
            What Is an{" "}
            <span className="text-gradient">E-Tongue?</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            An electronic tongue is a biomimetic sensor system that replicates human taste perception. 
            By analyzing the chemical composition of substances through multiple sensors, 
            it can objectively classify and identify Ayurvedic Dravya (medicinal substances).
          </p>
        </motion.div>

        {/* Visual representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-lg mx-auto mb-16"
        >
          <div className="relative aspect-square">
            {/* Central tongue/sensor icon */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            >
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <motion.div
                  key={angle}
                  className="absolute w-3 h-3 rounded-full bg-accent/30"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-80px)`,
                  }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                />
              ))}
            </motion.div>
            
            {/* Center icon */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
            >
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow">
                <FlaskConical className="w-14 h-14 text-primary-foreground" />
              </div>
            </motion.div>
            
            {/* Orbiting sensor indicators */}
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            >
              {features.map((feature, i) => {
                const angle = (i * 90) * (Math.PI / 180);
                const x = Math.cos(angle) * 120 + 50;
                const y = Math.sin(angle) * 120 + 50;
                return (
                  <motion.div
                    key={feature.title}
                    className={`absolute w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center shadow-soft`}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    whileHover={{ scale: 1.2 }}
                  >
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="warm-card p-6 group cursor-pointer"
            >
              <motion.div
                className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </motion.div>
              <h3 className="text-lg font-serif font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
