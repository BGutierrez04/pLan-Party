import { NavLink } from "react-router-dom";

// One object per link. Add a page here and the sidebar updates.
const navItems = [
  { to: "/home", label: "Home", icon: "🏠" },
  { to: "/schedule", label: "Schedule a session", icon: "📅" },
  { to: "/friends", label: "Friends", icon: "👥" },
  { to: "/search", label: "Search", icon: "🔍" },
];

export default function Sidebar() {
  return (
    <nav className="home-sidebar" aria-label="Main navigation">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className="home-nav-link"
          aria-label={item.label}
          title={item.label}
        >
          <span aria-hidden="true">{item.icon}</span>
        </NavLink>
      ))}
    </nav>
  );
}
