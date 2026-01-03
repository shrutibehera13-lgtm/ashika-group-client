import { RouteObject, useRoutes } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";

import LoginPage from "@/components/pages/auth/Login";
import ResetPasswordPage from "@/components/pages/auth/ResetPassword";
import Homepage from "@/pages";
import ClientManagementPage from "@/components/pages/client-management";
import RevenueAnalysisPage from "@/components/pages/revenue-analysis";
import ClientActivityPage from "@/components/pages/client-activity";
import DetailsPage from "@/components/pages/details";
import GuidelinesPage from "@/components/pages/guidelines";
import FormatPage from "@/components/pages/format";
import PublicRoute from "@/components/layout";
import ProtectedRoute from "@/components/layout/ProtectedRoute";

const Routes = () => {
  const routes: RouteObject[] = [
    {
      path: "/login",
      element: (
        <PublicRoute>
          <LoginPage />
        </PublicRoute>
      ),
    },
    {
      path: "/reset-password",
      element: (
        <PublicRoute>
          <ResetPasswordPage />
        </PublicRoute>
      ),
    },

    {
      element: (
        <ProtectedRoute>
          <DashboardLayout />
        </ProtectedRoute>
      ),
      children: [
        { path: "/", element: <Homepage /> },
        { path: "/client-management", element: <ClientManagementPage /> },
        { path: "/revenue-analysis", element: <RevenueAnalysisPage /> },
        { path: "/client-activity", element: <ClientActivityPage /> },
        { path: "/details", element: <DetailsPage /> },
        { path: "/guidelines", element: <GuidelinesPage /> },
        { path: "/format", element: <FormatPage /> },
      ],
    },

    { path: "*", element: <div>404 - Page Not Found</div> },
  ];

  return useRoutes(routes);
};

export default Routes;
