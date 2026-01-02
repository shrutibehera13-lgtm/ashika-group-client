import { SegmentedTabs } from "./SegmentedTabs";
import PortfolioChart from "./PortfolioChart";

type Props = {
  fy: "current" | "previous";
  onChangeFy: (v: "current" | "previous") => void;
};

export default function PortfolioValueCard({ fy, onChangeFy }: Props) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <p className="text-2xl font-bold text-slate-900">₹10,000,00,00</p>
            <button
              type="button"
              className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200"
              aria-label="Visibility"
              title="Visibility"
            >
              ⦿
            </button>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Your Profit is{" "}
            <span className="font-semibold text-blue-700">₹ 10,000,00</span>
          </p>
        </div>

        <SegmentedTabs
          tabs={[
            { id: "current", label: "Current FY" },
            { id: "previous", label: "Previous FY" },
          ]}
          value={fy}
          onChange={(id) => onChangeFy(id as "current" | "previous")}
        />
      </div>

      <div className="mt-6 h-64">
        <PortfolioChart fy={fy} />
      </div>
    </div>
  );
}
