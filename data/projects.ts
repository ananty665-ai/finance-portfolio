export type Project = {
  slug: string;
  type: "Quant" | "Excel" | "Research";
  title: string;
  summary: string;
  tools: string[];
  sections?: { heading: string; body: string }[];
  file?: string;          // e.g. "/files/model.xlsx" or "/files/report.pdf"
  repo?: string;          // GitHub URL
  preview?: string[][];   // Excel preview: first row is the header
};

// Add a project by adding one object. Its page and sitemap entry are generated.
export const projects: Project[] = [
  { slug: "monte-carlo", type: "Quant", title: "Monte Carlo price simulation",
    summary: "10,000 simulated price paths using geometric Brownian motion. Try it on the Calculators page.", tools: ["TypeScript"],
    sections: [{ heading: "Method", body: "Constant drift and volatility with normally distributed shocks. A fixed random seed makes results repeatable." },
      { heading: "Limitations", body: "Real returns have fat tails and changing volatility, which this model ignores." }] },
  { slug: "ai-modelling-framework", type: "Quant", title: "AI-assisted financial modelling framework",
    summary: "A structured prompt framework for financial models with data validation, source traceability and model-integrity checks.", tools: ["Generative AI", "Excel"] },
  { slug: "tata-motors", type: "Excel", title: "Tata Motors: three-statement model and forecast",
    summary: "Linked FY2013–FY2022 statements, ratio analysis and a five-year regression forecast.", tools: ["Excel", "FORECAST.LINEAR"],
    file: "/files/tata-motors-model.xlsx",
    preview: [["Metric", "FY2014", "FY2018", "FY2022"], ["Sales (₹ crore)", "2,32,834", "2,91,550", "2,78,454"],
      ["EBITDA margin", "15.0%", "10.8%", "8.9%"]] },
  { slug: "hdfc-banking-book", type: "Excel", title: "HDFC Bank: banking book financial model",
    summary: "Assumptions, balance-sheet and ratio-analysis tabs covering bank balance-sheet dynamics and key ratios.", tools: ["Excel"] },
];
