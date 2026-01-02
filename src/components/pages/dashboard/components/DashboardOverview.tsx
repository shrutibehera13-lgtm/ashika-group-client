import ClientActivityCard from "./ClientActivityCard";
import RevenueBreakdown from "./RevenueBreakdown";
import TotalRevenueCard from "./TotalRevenueCard";

export default function DashboardOverview() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-800">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <TotalRevenueCard />
              <RevenueBreakdown />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ClientActivityCard />
        </div>
      </div>
    </section>
  );
}
