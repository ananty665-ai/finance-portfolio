import Calculators from "@/components/Calculators";
export const metadata = { title: "Calculators", description: "DCF, CAGR, SIP, portfolio, VaR and Monte Carlo calculators." };
export default function Page() {
  return <><h1>Calculators</h1><p className="lead">For learning and illustration, not investment advice.</p><Calculators /></>;
}
