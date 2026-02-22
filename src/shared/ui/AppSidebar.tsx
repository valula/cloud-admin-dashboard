import { navItems } from "../navigation/navItems";
import { NavLink } from "react-router-dom";
type AppSidebarProps = {
  isCollapsed: boolean;
  onCollapse: () => void;
};

export const AppSidebar = ({ isCollapsed, onCollapse }: AppSidebarProps) => {
  return (
    <aside className={`app-sidebar ${isCollapsed ? "is-collapsed" : ""}`}>
      {!isCollapsed && (
        <button
          className="app-sidebar__collapse"
          onClick={onCollapse}
          type="button"
          title="Collapse sidebar"
        >
          Collapse
        </button>
      )}

      <div className="app-sidebar__title">Navigation</div>

      <nav className="app-nav">
        {navItems.map(({ to, label, icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => {
              if (isCollapsed) onCollapse();
            }}
            className={({ isActive }) =>
              `app-nav__item ${isActive ? "is-active" : ""}`
            }
          >
            <span className="app-nav__icon">{icon}</span>
            <span className="app-nav__label">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};