import { CalculatorPage, calculatorMetadata } from "@/components/pages/CalculatorPage";

export const metadata = calculatorMetadata("ro");
export default function Page() {
  return <CalculatorPage lang="ro" />;
}
