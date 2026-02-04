export default function Topbar() {
  return (
    <header className="topbar">
      <div className="search">
        <span className="search-icon">⌕</span>
        <input placeholder="Search RFQs, suppliers, audit logs" />
      </div>
      <div className="topbar-actions">
        <button className="ghost">Notifications</button>
        <div className="user">
          <div className="avatar">OT</div>
          <div>
            <div className="user-name">Olivia Tan</div>
            <div className="user-role">Procurement</div>
          </div>
        </div>
      </div>
    </header>
  );
}
