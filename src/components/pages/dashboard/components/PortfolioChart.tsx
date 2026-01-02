import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { portfolioSeries } from "./data";

type Props = { fy: "current" | "previous" };

function formatINRCompact(v: number) {
  if (v >= 100000) return `₹${Math.round(v / 1000)}k`;
  if (v >= 1000) return `₹${Math.round(v / 1000)}k`;
  return `₹${v}`;
}

export default function PortfolioChart({ fy }: Props) {
  const data =
    fy === "current"
      ? portfolioSeries
      : portfolioSeries.map((p) => ({
          ...p,
          value: Math.max(0, Math.round(p.value * 0.9)),
        }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
      >
        <defs>
          <linearGradient id="pvFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#2563EB" stopOpacity={0.02} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis
          dataKey="month"
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={false}
        />
        <YAxis
          tickFormatter={formatINRCompact}
          tick={{ fill: "#64748B", fontSize: 12 }}
          axisLine={false}
          width={50}
        />
        <Tooltip
          contentStyle={{ borderRadius: 12, borderColor: "#E2E8F0" }}
          formatter={(value) => [
            `₹${(value ?? 0).toLocaleString("en-IN")}`,
            "Value",
          ]}
        />

        <Area
          type="monotone"
          dataKey="value"
          stroke="#2563EB"
          strokeWidth={2}
          fill="url(#pvFill)"
          dot={false}
          activeDot={{ r: 5 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
