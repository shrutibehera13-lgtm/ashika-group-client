import React from "react";
import { Sidebar } from "./Sidebar/Sidebar";
import { Header } from "../shared";

const Layout: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  return (
    <>
      <Header />
      <Sidebar />
      {children}
    </>
  );
};

export default Layout;
