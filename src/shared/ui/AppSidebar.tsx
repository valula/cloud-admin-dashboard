type AppSidebarProps = {
  isCollapsed: boolean;
  onCollapse: () => void;
};

export const AppSidebar = ({ isCollapsed, onCollapse }: AppSidebarProps) => {
  return (
    <aside className="app-sidebar">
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
        <a className="app-nav__item is-active" href="#">
          <span className="app-nav__icon">🏠</span>
          <span className="app-nav__label">Dashboard</span>
        </a>
        <a className="app-nav__item" href="#">
          <span className="app-nav__icon">🧩</span>
          <span className="app-nav__label">Resources</span>
        </a>
        <a className="app-nav__item" href="#">
          <span className="app-nav__icon">💳</span>
          <span className="app-nav__label">Billing</span>
        </a>
        <a className="app-nav__item" href="#">
          <span className="app-nav__icon">⚙️</span>
          <span className="app-nav__label">Settings</span>
        </a>
      </nav>
    </aside>
  );
};