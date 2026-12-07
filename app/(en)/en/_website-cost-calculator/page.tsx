import { CalculatorPage, calculatorMetadata } from "@/components/pages/CalculatorPage";

export const metadata = calculatorMetadata("en");
export default function Page() {
  return <CalculatorPage lang="en" />;
}
