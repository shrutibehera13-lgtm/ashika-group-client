import { RouteObject, useRoutes } from "react-router-dom";
import { FC } from "react";
import Homepage from "@/pages";

// Lazy load your pages

const Routes: FC = () => {
  const routes: RouteObject[] = [
    {
      path: "/",
      element: <Homepage />,
    },
    {
      path: "*",
      element: <div>404 - Page Not Found</div>,
    },
  ];

  return useRoutes(routes);
};

export default Routes;
