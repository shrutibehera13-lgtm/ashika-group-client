import { FC } from "react";
import "./App.scss";
import { BrowserRouter } from "react-router-dom";
import Routes from "./routes";
import Layout from "./components/layout";
import { Header } from "./components/shared";
import { Sidebar } from "./components/layout/Sidebar/Sidebar";

const App: FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <BrowserRouter>
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="ml-[250px] pt-[60px] flex-1">
            <Layout>
              <Routes />
            </Layout>
          </main>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
