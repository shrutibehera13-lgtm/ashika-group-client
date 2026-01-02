import { revenueBreakdown } from "./data";

const toneClasses: Record<string, { wrap: string; pill: string }> = {
  purple: { wrap: "bg-violet-100", pill: "bg-white text-violet-700" },
  amber: { wrap: "bg-amber-100", pill: "bg-white text-amber-700" },
  green: { wrap: "bg-emerald-100", pill: "bg-white text-emerald-700" },
};

export default function RevenueBreakdown() {
  return (
    <div className="space-y-3">
      {revenueBreakdown.map((item) => {
        const t = toneClasses[item.tone];
        return (
          <div
            key={item.label}
            className={[
              "flex items-center justify-between gap-3 rounded-xl px-3 py-3",
              "ring-1 ring-slate-200",
              t.wrap,
            ].join(" ")}
          >
            <p className="text-sm font-medium text-slate-800">{item.label}</p>
            <span
              className={[
                "rounded-lg px-3 py-1 text-sm font-semibold",
                t.pill,
              ].join(" ")}
            >
              {item.value}
            </span>
          </div>
        );
      })}
    </div>
  );
}
