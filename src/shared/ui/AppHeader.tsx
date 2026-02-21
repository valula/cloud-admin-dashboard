type AppHeaderProps = {
  isCollapsed: boolean;
  onToggleSidebar: () => void;
};

export const AppHeader = ({ isCollapsed, onToggleSidebar }: AppHeaderProps) => {
  return (
    <header className="app-header">
      <div className="app-header__left">
        <button
          className="app-toggle"
          onClick={onToggleSidebar}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          type="button"
        >
          {isCollapsed ? "☰" : "←"}
        </button>

        <span className="app-brand">Cloud Admin</span>
      </div>

      <div className="app-header__right">
        <button className="app-tenant" type="button">
          Tenant: Default
        </button>
        <div className="app-user">Val</div>
      </div>
    </header>
  );
};