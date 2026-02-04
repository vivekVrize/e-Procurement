import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import StatusChip from "../components/StatusChip.jsx";
import { submissions } from "../data/mock.js";

export default function Opening() {
  return (
    <Layout
      title="Tender Opening"
      actions={
        <div className="action-row">
          <button className="ghost">Request witness</button>
          <button className="primary">Initiate opening</button>
        </div>
      }
    >
      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="Dual-control opening"
            subtitle="Authorized + Witness must confirm"
          />
          <div className="dual-control">
            <div>
              <div className="dual-title">Authorized officer</div>
              <p>Olivia Tan</p>
              <div className="dual-status">Ready to unlock</div>
            </div>
            <div>
              <div className="dual-title">Witnessing officer</div>
              <p>Daniel Lim</p>
              <div className="dual-status">Pending confirmation</div>
            </div>
          </div>
          <div className="lock-panel">
            <div>
              <div className="lock-title">RFQ cut-off enforced</div>
              <p>Submissions locked until Feb 19, 2026 · 5:00 PM.</p>
            </div>
            <button className="ghost">View lock log</button>
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="Submission vault"
            subtitle="Encrypted until opening"
          />
          <div className="table">
            <div className="table-row header">
              <div>Supplier</div>
              <div>Received</div>
              <div>Status</div>
            </div>
            {submissions.map((submission) => (
              <div key={submission.supplier} className="table-row">
                <div className="table-title">{submission.supplier}</div>
                <div>{submission.received}</div>
                <div>
                  <StatusChip status={submission.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
