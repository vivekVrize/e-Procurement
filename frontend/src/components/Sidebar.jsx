import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/" },
  { label: "RFQ Management", to: "/rfq" },
  { label: "Supplier Invites", to: "/suppliers" },
  { label: "Tender Opening", to: "/opening" },
  { label: "Evaluation", to: "/evaluation" },
  { label: "Award", to: "/award" },
  { label: "Audit Log", to: "/audit" },
  { label: "Access Control", to: "/access" },
  { label: "Supplier Submission", to: "/submit" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-mark">TC</div>
        <div>
          <div className="logo-title">TownCouncil</div>
          <div className="logo-sub">e-Procurement MVP</div>
        </div>
      </div>
      <nav className="nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="pill">Compliance-first</div>
        <div className="pill">Email-centric</div>
      </div>
    </aside>
  );
}
