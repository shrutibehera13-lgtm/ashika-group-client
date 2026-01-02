import { RouteObject, useRoutes } from "react-router-dom";
import { FC } from "react";
import Homepage from "@/pages";
import LoginPage from "@/components/pages/auth/Login";
import ResetPasswordPage from "@/components/pages/auth/ResetPassword";
import ClientActivityPage from "@/components/pages/client-activity";
import RevenueAnalysisPage from "@/components/pages/revenue-analysis";
import DetailsPage from "@/components/pages/details";
import GuidelinesPage from "@/components/pages/guidelines";
import FormatPage from "@/components/pages/format";
import ClientManagementPage from "@/components/pages/client-management";

const Routes: FC = () => {
  const routes: RouteObject[] = [
    {
      path: "/",
      element: <Homepage />,
    },
    { path: "/login", element: <LoginPage /> },
    { path: "/reset-password", element: <ResetPasswordPage /> },
    {
      path: "*",
      element: <div>404 - Page Not Found</div>,
    },
    { path: "/client-management", element: <ClientManagementPage /> },
    { path: "/revenue-analysis", element: <RevenueAnalysisPage /> },
    { path: "/client-activity", element: <ClientActivityPage /> },
    { path: "/details", element: <DetailsPage /> },
    { path: "/guidelines", element: <GuidelinesPage /> },
    { path: "/format", element: <FormatPage /> },
  ];

  return useRoutes(routes);
};

export default Routes;
