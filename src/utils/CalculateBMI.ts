export const calculateBMI = (weight: number, height: number) => {
  const h = height / 100;
  const bmi = weight / (h * h);

  let status = "Normal";
  if (bmi < 18.5) status = "Underweight";
  else if (bmi > 25) status = "Overweight";

  return { bmi: Number(bmi.toFixed(1)), status };
};
