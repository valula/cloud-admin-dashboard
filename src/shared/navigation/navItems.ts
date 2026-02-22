export type NavItem = {
  to: string;
  label: string;
  icon: string;
  end?: boolean;
};

export const navItems: NavItem[] = [
  { to: "/", label: "Dashboard", icon: "🏠", end: true },
  { to: "/resources", label: "Resources", icon: "🧰" },
  { to: "/billing", label: "Billing", icon: "💳" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
];