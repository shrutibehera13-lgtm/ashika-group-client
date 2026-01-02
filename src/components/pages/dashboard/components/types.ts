export type RevenueBreakdownItem = {
  label: string;
  value: string;
  tone: "purple" | "amber" | "green";
};

export type PortfolioPoint = {
  month: string;
  value: number;
};

export type DonutItem = {
  name: string;
  value: number;
  color: string;
};
