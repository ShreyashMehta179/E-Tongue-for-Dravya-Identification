export async function predictModel(pH: number, tds: number, turbidity: number) {
  const res = await fetch(
    `http://localhost:8000/predict?pH=${pH}&TDS=${tds}&Turbidity=${turbidity}`
  );

  if (!res.ok) throw new Error("Prediction failed");

  return await res.json();
}
