import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { donutData } from "./data";
import { SegmentedTabs } from "./SegmentedTabs";

type Props = {
  mode: "broker" | "mfsip";
  onChangeMode: (v: "broker" | "mfsip") => void;
};

export default function DonutBreakdownCard({ mode, onChangeMode }: Props) {
  const tabs = [
    { id: "broker", label: "Broker" },
    { id: "mfsip", label: "M/F & SIP" },
  ] as const;

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-center justify-end">
        <SegmentedTabs
          tabs={tabs.map((t) => ({ id: t.id, label: t.label }))}
          value={mode}
          onChange={(id) => onChangeMode(id as Props["mode"])}
          className="w-full justify-between md:w-auto"
        />
      </div>

      <div className="mt-4 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={donutData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
            >
              {donutData.map((d) => (
                <Cell key={d.name} fill={d.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: 12, borderColor: "#E2E8F0" }}
              // formatter={(v: number, _n, p: any) => [
              //   `${v}%`,
              //   p?.payload?.name ?? "",
              // ]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {donutData.map((d) => (
          <div
            key={d.name}
            className="flex items-center gap-2 text-xs text-slate-700"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: d.color }}
            />
            <span className="truncate">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
