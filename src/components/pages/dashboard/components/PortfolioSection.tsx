import { useState } from "react";
import PortfolioValueCard from "./PortfolioValueCard";
import DonutBreakdownCard from "./DonutBreakdownCard";

export default function PortfolioSection() {
  const [fy, setFy] = useState<"current" | "previous">("current");
  const [mode, setMode] = useState<"broker" | "mfsip">("broker");

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">Portfolio Value</h2>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <PortfolioValueCard fy={fy} onChangeFy={setFy} />
        </div>
        <div className="lg:col-span-4">
          <DonutBreakdownCard mode={mode} onChangeMode={setMode} />
        </div>
      </div>
    </section>
  );
}
