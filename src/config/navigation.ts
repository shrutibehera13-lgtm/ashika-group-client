import { IconProps } from "@/types/components";

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: IconProps["iconName"];
}

export const navItems: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/",
    icon: "dashboard",
  },
  {
    id: "Client-Management",
    label: "Client Management",
    path: "/client-management",
    icon: "users",
  },
  {
    id: "revenue-analysis",
    label: "Revenue Analysis",
    path: "/revenue-analysis",
    icon: "bar-chart",
  },
  {
    id: "client-activity",
    label: "Client Activity",
    path: "/client-activity",
    icon: "activity",
  },
  {
    id: "details",
    label: "Details",
    path: "/details",
    icon: "file-text",
  },
  {
    id: "guidelines",
    label: "Do's & Don'ts",
    path: "/guidelines",
    icon: "alert-circle",
  },
  {
    id: "format",
    label: "Change Format",
    path: "/format",
    icon: "settings",
  },
];
