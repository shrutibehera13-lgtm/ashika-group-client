import React from "react";
import { Sidebar } from "./Sidebar/Sidebar";
import { Header } from "../shared";

const Layout: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <main className="w-screen h-screen flex flex-col overflow-hidden">
      <Header />
      <div className="flex h-full w-screen max-h-screen overflow-x-hidden ">
        <Sidebar />
        <div className="h-full max-h-full overflow-y-auto overflow-x-hidden flex-1 bg-secondary rounded-3xl">
          {children}
        </div>
      </div>
    </main>
  );
};

export default Layout;
