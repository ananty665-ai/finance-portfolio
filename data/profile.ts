export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const profile = {
  name: "Anant Yadav",
  headline: "B.Sc. Finance & Analytics student, Mumbai",
  about: "I am looking for a finance, banking and operations internship in Mumbai. My project work is in Excel-based company analysis, modelling and forecasting.",
  email: "ananty665@gmail.com",
  linkedin: "", // paste your profile link between the quotes
  github: "",   // paste your profile link between the quotes
  resume: "/files/resume.pdf", // button appears once this file exists
  skills: {
    Finance: ["Banking and UPI", "Financial statement, ratio and cash-flow analysis", "Forecasting", "DCF valuation", "Comparable company analysis", "Three-statement modelling"],
    Technical: ["Excel (XLOOKUP, pivot tables, data tables, sensitivity)", "Power BI (basic)", "Tally Prime", "GST filing"],
  },
  experience: [{ title: "Investment Banking Job Simulation, J.P. Morgan on Forage", period: "October 2025", detail: "Virtual job simulation (not employment)." }],
  education: [{ title: "B.Sc. Finance & Analytics, Thakur College of Science & Commerce", period: "2025–2028 (expected)", detail: "Coursework: Banking & UPI, Equity Markets, Debt Markets, Mutual Funds, Derivatives" }],
  certifications: [
    { title: "NISM Series V-A: Mutual Fund Distributors", period: "", detail: "NISM" },
    { title: "NISM Series XV: Research Analyst", period: "", detail: "NISM" },
    { title: "SEBI Investor Awareness Test (SIAT)", period: "", detail: "Cleared" },
  ],
};
