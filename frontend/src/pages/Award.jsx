import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";

export default function Award() {
  return (
    <Layout
      title="Award & Outcome"
      actions={
        <div className="action-row">
          <button className="ghost">Draft regret email</button>
          <button className="primary">Issue award</button>
        </div>
      }
    >
      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="Award decision"
            subtitle="Select supplier and capture justification"
          />
          <div className="form-grid">
            <label>
              Awarded supplier
              <input placeholder="Ascend Services" />
            </label>
            <label>
              Award amount
              <input placeholder="$40,100" />
            </label>
            <label className="full">
              Justification summary
              <textarea
                rows="5"
                placeholder="Best-value submission with highest compliance and delivery score."
              />
            </label>
            <div className="form-actions">
              <button className="ghost">Save draft</button>
              <button className="primary">Send approvals</button>
            </div>
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="Notifications"
            subtitle="Automated emails to suppliers"
          />
          <div className="notification-card">
            <div>
              <div className="notification-title">Awarded supplier</div>
              <p>Send letter of award and PO.</p>
            </div>
            <button className="ghost">Preview</button>
          </div>
          <div className="notification-card">
            <div>
              <div className="notification-title">Unsuccessful suppliers</div>
              <p>Send regret notifications after approval.</p>
            </div>
            <button className="ghost">Preview</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
