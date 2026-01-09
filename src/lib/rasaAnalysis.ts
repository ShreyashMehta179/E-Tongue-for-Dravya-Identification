// Rasa (taste) analysis logic for E-Tongue
// This module implements rule-based taste classification
// Future scope: Replace with ML model integration

interface SensorValues {
  ph: number;
  tds: number;
  turbidity: number;
}

export interface RasaProfile {
  sweet: number;
  sour: number;
  salty: number;
  bitter: number;
  pungent: number;
}

export interface DravyaResult {
  dravyaName: string;
  dominantRasa: string;
  confidence: number;
  sensorSummary: SensorValues;
}

// Dravya database with associated taste profiles
// Future scope: Extend to include all 11 Rasas and comprehensive herb database
const dravyaDatabase: Record<string, { rasaProfile: RasaProfile; description: string }> = {
  "Amalaki (Amla)": {
    rasaProfile: { sweet: 30, sour: 85, salty: 10, bitter: 25, pungent: 15 },
    description: "Indian Gooseberry - rich in Vitamin C",
  },
  "Haritaki": {
    rasaProfile: { sweet: 20, sour: 15, salty: 25, bitter: 45, pungent: 30 },
    description: "Chebulic Myrobalan - digestive support",
  },
  "Guduchi (Giloy)": {
    rasaProfile: { sweet: 25, sour: 10, salty: 15, bitter: 75, pungent: 20 },
    description: "Heart-leaved moonseed - immunity booster",
  },
  "Yashtimadhu (Licorice)": {
    rasaProfile: { sweet: 90, sour: 5, salty: 10, bitter: 15, pungent: 5 },
    description: "Licorice root - soothing properties",
  },
  "Maricha (Black Pepper)": {
    rasaProfile: { sweet: 5, sour: 10, salty: 15, bitter: 20, pungent: 95 },
    description: "Black pepper - digestive stimulant",
  },
  "Lavanga (Clove)": {
    rasaProfile: { sweet: 15, sour: 5, salty: 10, bitter: 25, pungent: 85 },
    description: "Clove - aromatic and antimicrobial",
  },
  "Saindhava (Rock Salt)": {
    rasaProfile: { sweet: 10, sour: 5, salty: 95, bitter: 5, pungent: 5 },
    description: "Himalayan rock salt - mineral-rich",
  },
  "Nimba (Neem)": {
    rasaProfile: { sweet: 5, sour: 5, salty: 5, bitter: 95, pungent: 15 },
    description: "Neem - purifying and detoxifying",
  },
};

// Normalize sensor values to 0-100 range
function normalizeSensorValue(value: number, min: number, max: number): number {
  return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
}

// Convert sensor readings to Rasa intensity scores
// This is a rule-based approximation; ML model integration planned for future
export function calculateRasaProfile(sensors: SensorValues): RasaProfile {
  const phNorm = normalizeSensorValue(sensors.ph, 0, 14);
  const tdsNorm = normalizeSensorValue(sensors.tds, 0, 2000);
  const turbidityNorm = normalizeSensorValue(sensors.turbidity, 0, 1000);

  // Rule-based Rasa calculation
  // Sweet: Higher pH (alkaline), moderate TDS
  const sweet = Math.min(100, Math.max(0, 
    phNorm * 0.4 + (100 - tdsNorm * 0.3) + (100 - turbidityNorm * 0.2)
  ) / 1.9);

  // Sour: Lower pH (acidic), moderate to high TDS
  const sour = Math.min(100, Math.max(0,
    (100 - phNorm) * 0.6 + tdsNorm * 0.3 + turbidityNorm * 0.1
  ));

  // Salty: High TDS, moderate pH
  const salty = Math.min(100, Math.max(0,
    tdsNorm * 0.7 + Math.abs(50 - phNorm) * 0.2 + (100 - turbidityNorm * 0.1)
  ) / 1.2);

  // Bitter: Higher turbidity, alkaline pH
  const bitter = Math.min(100, Math.max(0,
    turbidityNorm * 0.5 + phNorm * 0.3 + (100 - tdsNorm * 0.2)
  ) / 1.1);

  // Pungent: Extreme pH values, lower turbidity
  const pungent = Math.min(100, Math.max(0,
    Math.abs(50 - phNorm) * 0.8 + (100 - turbidityNorm * 0.3) + tdsNorm * 0.2
  ) / 1.3);

  return {
    sweet: Math.round(sweet),
    sour: Math.round(sour),
    salty: Math.round(salty),
    bitter: Math.round(bitter),
    pungent: Math.round(pungent),
  };
}

// Calculate similarity between two Rasa profiles
function calculateSimilarity(profile1: RasaProfile, profile2: RasaProfile): number {
  const keys: (keyof RasaProfile)[] = ["sweet", "sour", "salty", "bitter", "pungent"];
  let totalDiff = 0;
  
  keys.forEach((key) => {
    totalDiff += Math.pow(profile1[key] - profile2[key], 2);
  });
  
  // Convert to similarity percentage (0-100)
  const maxDiff = 5 * Math.pow(100, 2); // Max possible difference
  return Math.round((1 - Math.sqrt(totalDiff) / Math.sqrt(maxDiff)) * 100);
}

// Identify Dravya based on sensor readings
export function identifyDravya(sensors: SensorValues): DravyaResult {
  const sampleProfile = calculateRasaProfile(sensors);
  
  // Find the dominant Rasa
  const rasaEntries = Object.entries(sampleProfile) as [keyof RasaProfile, number][];
  const [dominantRasa, dominantValue] = rasaEntries.reduce((max, current) =>
    current[1] > max[1] ? current : max
  );
  
  // Find best matching Dravya
  let bestMatch = { name: "Unknown Dravya", confidence: 0 };
  
  Object.entries(dravyaDatabase).forEach(([name, data]) => {
    const similarity = calculateSimilarity(sampleProfile, data.rasaProfile);
    if (similarity > bestMatch.confidence) {
      bestMatch = { name, confidence: similarity };
    }
  });
  
  // Format dominant Rasa name
  const rasaNames: Record<keyof RasaProfile, string> = {
    sweet: "Sweet",
    sour: "Sour",
    salty: "Salty",
    bitter: "Bitter",
    pungent: "Pungent",
  };

  return {
    dravyaName: bestMatch.name,
    dominantRasa: rasaNames[dominantRasa],
    confidence: bestMatch.confidence,
    sensorSummary: sensors,
  };
}

// Reference profiles for comparison visualization
export const referenceProfiles: Record<string, RasaProfile> = {
  balanced: { sweet: 50, sour: 50, salty: 50, bitter: 50, pungent: 50 },
  tridosha: { sweet: 60, sour: 40, salty: 35, bitter: 45, pungent: 30 },
};
