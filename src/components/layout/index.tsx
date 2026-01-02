import React from "react";
import { Sidebar } from "./Sidebar/Sidebar";
import { Header } from "../shared";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header />
      <div className="flex flex-1 min-h-0 w-full overflow-hidden">
        <Sidebar />
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-secondary rounded-3xl">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
