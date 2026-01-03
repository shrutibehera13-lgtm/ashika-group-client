import React from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar/Sidebar";
import { Header } from "../shared";

const DashboardLayout: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#eef7ff] rounded-xl">
      <Header />
      <div className="flex flex-1 min-h-0 w-full overflow-hidden">
        <Sidebar />
        <main className="p-4 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
