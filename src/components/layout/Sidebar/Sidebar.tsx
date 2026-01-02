import { Link, useLocation } from "react-router-dom";
import { navItems } from "@/config/navigation";
import "./Sidebar.scss";
import { Icon } from "@/components/shared/icon";
import { COLORS } from "@/constants/ui-colors";
import clsx from "clsx";

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="sidebar bg-white">
      <nav className="sidebar-nav pt-6 ml-10">
        <ul className="nav-list">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li
                key={item.id}
                className={clsx("w-56  h-24 flex flex-col justify-between", {
                  "bg-secondary ": isActive,
                })}
              >
                <div className="w-full h-6 rounded-br-[5000px] bg-white" />
                <div className="">
                  <Link
                    to={item.path}
                    className={`flex gap-2 pl-2 items-center ${
                      isActive ? "active" : ""
                    }`}
                  >
                    <Icon
                      iconName={item.icon}
                      iconColor={
                        isActive ? COLORS["primary"] : COLORS.gray[500]
                      }
                    />
                    <span className="nav-label">{item.label}</span>
                  </Link>
                </div>
                <div className="w-full h-6 rounded-tr-full bg-white" />
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};
