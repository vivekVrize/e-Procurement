import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { suppliers } from "../data/mock.js";

export default function Suppliers() {
  return (
    <Layout
      title="Supplier Invitations"
      actions={
        <div className="action-row">
          <button className="ghost">Upload list</button>
          <button className="primary">Send invitations</button>
        </div>
      }
    >
      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="Invite list"
            subtitle="Predefined suppliers for this RFQ"
          />
          <div className="table">
            <div className="table-row header">
              <div>Supplier</div>
              <div>Email</div>
              <div>Status</div>
            </div>
            {suppliers.map((supplier) => (
              <div key={supplier.email} className="table-row">
                <div className="table-title">{supplier.name}</div>
                <div>{supplier.email}</div>
                <div className="table-sub">Ready</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="Email template"
            subtitle="System-generated invitation email"
          />
          <div className="email-preview">
            <div className="email-subject">
              Subject: RFQ Invitation — Lift Maintenance Services
            </div>
            <p>Hello supplier,</p>
            <p>
              You are invited to submit a quotation for RFQ-2026-1042. Please
              review the attached RFQ pack and submit your quotation before Feb
              19, 2026 · 5:00 PM.
            </p>
            <p className="email-link">Secure submission link: /submit</p>
            <p>
              This link is unique to your organisation and allows one-time
              submission only.
            </p>
            <div className="email-actions">
              <button className="ghost">Edit template</button>
              <button className="primary">Send now</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
