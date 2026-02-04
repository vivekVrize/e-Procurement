import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

export default function Layout({ title, children, actions, badge }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-body">
        <Topbar />
        <div className="page">
          <div className="page-header">
            <div>
              <div className="eyebrow">TownCouncil e-Procurement</div>
              <h1>
                {title} {badge && <span className="badge">{badge}</span>}
              </h1>
            </div>
            {actions && <div className="page-actions">{actions}</div>}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
