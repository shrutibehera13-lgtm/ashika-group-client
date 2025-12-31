import { FC } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
import { setUser } from "@/store/slices/authSlice";
import Profile from "@/components/Profile";
import "./App.scss";
import { Header } from "./components/shared";
import { BrowserRouter } from "react-router-dom";
import Routes from "./routes";

const App: FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <BrowserRouter>
        <Header />
        <Routes />
      </BrowserRouter>
    </div>
  );
};

export default App;
