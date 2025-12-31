export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
}

export const navItems: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/",
    icon: "📊",
  },
  {
    id: "products",
    label: "Products",
    path: "/products",
    icon: "📦",
  },
  {
    id: "orders",
    label: "Orders",
    path: "/orders",
    icon: "🛒",
  },
  {
    id: "customers",
    label: "Customers",
    path: "/customers",
    icon: "👥",
  },
  {
    id: "analytics",
    label: "Analytics",
    path: "/analytics",
    icon: "📈",
  },
  {
    id: "settings",
    label: "Settings",
    path: "/settings",
    icon: "⚙️",
  },
];
