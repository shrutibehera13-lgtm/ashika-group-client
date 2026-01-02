import DashboardOverview from "./components/DashboardOverview";
import PortfolioSection from "./components/PortfolioSection";

export default function Dashboard() {
  return (
    <div className="p-6">
      <DashboardOverview />
      <PortfolioSection />
    </div>
  );
}
