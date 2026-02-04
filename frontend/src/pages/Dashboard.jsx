import { Link } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import StatusChip from "../components/StatusChip.jsx";
import { rfqs, steps } from "../data/mock.js";

export default function Dashboard() {
  return (
    <Layout
      title="Command Center"
      actions={
        <div className="action-row">
          <button className="ghost">Export Snapshot</button>
          <button className="primary">Create RFQ</button>
        </div>
      }
    >
      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="Today at a glance"
            subtitle="Active RFQs and critical milestones"
          />
          <div className="stats">
            <StatCard label="Active RFQs" value="4" hint="2 issued, 2 approved" />
            <StatCard label="Submissions" value="9" hint="Across 3 RFQs" />
            <StatCard label="Pending approvals" value="2" hint="HOD sign-off" />
          </div>
          <div className="milestones">
            <div>
              <div className="milestone-label">Next cut-off</div>
              <div className="milestone-value">Feb 14, 2026 · 12:00 PM</div>
            </div>
            <div>
              <div className="milestone-label">Next opening</div>
              <div className="milestone-value">Feb 19, 2026 · 5:15 PM</div>
            </div>
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="RFQ journey"
            subtitle="Happy path flow for $5K–$70K"
          />
          <div className="timeline">
            {steps.map((step, index) => (
              <div key={step} className="timeline-row">
                <div className="timeline-index">{index + 1}</div>
                <div>
                  <div className="timeline-title">{step}</div>
                  <div className="timeline-sub">
                    {index === 1
                      ? "HOD approval gate"
                      : index === 3
                      ? "Supplier submission via secure link"
                      : index === 4
                      ? "Two-user digital lock"
                      : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <SectionHeader
          title="RFQs in motion"
          subtitle="Track status, cut-off, and submissions"
          action={<button className="ghost">View all</button>}
        />
        <div className="table">
          <div className="table-row header">
            <div>RFQ</div>
            <div>Status</div>
            <div>Cut-off</div>
            <div>Suppliers</div>
            <div>Submissions</div>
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
              <div>{rfq.cutoff}</div>
              <div>{rfq.suppliersInvited}</div>
              <div>{rfq.submissions}</div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
