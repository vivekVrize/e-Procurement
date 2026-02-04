import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import StatusChip from "../components/StatusChip.jsx";
import { rfqs } from "../data/mock.js";

export default function RFQManagement() {
  return (
    <Layout
      title="RFQ Management"
      actions={
        <div className="action-row">
          <button className="ghost">Import template</button>
          <button className="primary">New RFQ</button>
        </div>
      }
    >
      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="Create RFQ"
            subtitle="Capture essentials for the happy path"
          />
          <div className="form-grid">
            <label>
              RFQ title
              <input placeholder="Lift maintenance services" />
            </label>
            <label>
              Value range
              <input placeholder="$5,000 – $70,000" />
            </label>
            <label>
              Cut-off date & time
              <input placeholder="Feb 19, 2026 · 5:00 PM" />
            </label>
            <label>
              Approving officer
              <input placeholder="HOD / Approver" />
            </label>
            <label className="full">
              Scope summary
              <textarea
                placeholder="Brief scope of work, timelines, submission notes"
                rows="4"
              />
            </label>
            <div className="form-actions">
              <button className="ghost">Save draft</button>
              <button className="primary">Submit for approval</button>
            </div>
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="Approval workflow"
            subtitle="Compliance-first gate before issuance"
          />
          <div className="approval">
            <div>
              <div className="approval-title">Procurement prepares RFQ</div>
              <p>Ensure RFQ details, docs, and evaluation matrix are complete.</p>
            </div>
            <div>
              <div className="approval-title">HOD review & approval</div>
              <p>System logs approval time, remarks, and version.</p>
            </div>
            <div>
              <div className="approval-title">RFQ issued to suppliers</div>
              <p>Invitations and submission links are generated automatically.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <SectionHeader
          title="RFQ register"
          subtitle="Track and manage RFQs"
        />
        <div className="table">
          <div className="table-row header">
            <div>RFQ</div>
            <div>Status</div>
            <div>Value range</div>
            <div>Owner</div>
            <div>Cut-off</div>
          </div>
          {rfqs.map((rfq) => (
            <Link key={rfq.id} to={`/rfq/${rfq.id}`} className="table-row">
              <div>
                <div className="table-title">{rfq.title}</div>
                <div className="table-sub">{rfq.id}</div>
              </div>
              <div>
                <StatusChip status={rfq.status} />
              </div>
              <div>{rfq.valueRange}</div>
              <div>{rfq.owner}</div>
              <div>{rfq.cutoff}</div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
