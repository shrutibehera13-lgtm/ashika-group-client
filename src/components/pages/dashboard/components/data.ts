import type { DonutItem, PortfolioPoint, RevenueBreakdownItem } from "./types";

export const revenueBreakdown: RevenueBreakdownItem[] = [
  { label: "including brokerage fees", value: "₹50,000.00", tone: "purple" },
  { label: "Commissions", value: "₹50,000.00", tone: "amber" },
  { label: "Other sources", value: "₹50,000.00", tone: "green" },
];

export const portfolioSeries: PortfolioPoint[] = [
  { month: "Jan", value: 120000 },
  { month: "Feb", value: 200000 },
  { month: "Mar", value: 100000 },
  { month: "Apr", value: 110000 },
  { month: "May", value: 190000 },
  { month: "Jun", value: 140000 },
  { month: "Jul", value: 180000 },
  { month: "Aug", value: 240000 },
  { month: "Sep", value: 260000 },
  { month: "Oct", value: 220000 },
  { month: "Nov", value: 210000 },
  { month: "Dec", value: 300000 },
];

export const donutData: DonutItem[] = [
  { name: "Commodity", value: 14, color: "#0B3B77" },
  { name: "Currency", value: 45, color: "#B794F4" },
  { name: "Intraday", value: 10, color: "#2B6CB0" },
  { name: "Feature", value: 20, color: "#F6AD55" },
  { name: "Delivery", value: 16, color: "#48BB78" },
  { name: "Option", value: 20, color: "#63B3ED" },
];
