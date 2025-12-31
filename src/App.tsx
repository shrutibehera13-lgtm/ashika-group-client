import { FC } from "react";
import "./App.scss";
import { BrowserRouter } from "react-router-dom";
import Routes from "./routes";
import Layout from "./components/layout";

const App: FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <BrowserRouter>
        <div className="flex">
          <main className=" flex-1">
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
