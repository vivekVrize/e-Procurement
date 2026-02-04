import { useParams } from "react-router-dom";
import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import Stepper from "../components/Stepper.jsx";
import StatusChip from "../components/StatusChip.jsx";
import { rfqs, steps, evaluationMatrix } from "../data/mock.js";

export default function RFQDetails() {
  const { id } = useParams();
  const rfq = rfqs.find((item) => item.id === id) || rfqs[0];

  return (
    <Layout
      title={rfq.title}
      badge={rfq.id}
      actions={
        <div className="action-row">
          <button className="ghost">Extend cut-off</button>
          <button className="primary">Issue RFQ</button>
        </div>
      }
    >
      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="RFQ snapshot"
            subtitle="Track status and compliance gates"
          />
          <div className="snapshot">
            <div>
              <div className="snapshot-label">Status</div>
              <StatusChip status={rfq.status} />
            </div>
            <div>
              <div className="snapshot-label">Value range</div>
              <div className="snapshot-value">{rfq.valueRange}</div>
            </div>
            <div>
              <div className="snapshot-label">Cut-off</div>
              <div className="snapshot-value">{rfq.cutoff}</div>
            </div>
            <div>
              <div className="snapshot-label">Suppliers invited</div>
              <div className="snapshot-value">{rfq.suppliersInvited}</div>
            </div>
          </div>
          <div className="divider" />
          <div className="stepper-wrapper">
            <Stepper steps={steps} activeIndex={2} />
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="Documents"
            subtitle="RFQ pack and supplier responses"
          />
          <div className="doc-list">
            <div className="doc-item">
              <div>
                <div className="doc-title">RFQ Specification.pdf</div>
                <div className="doc-sub">Version 1 · 2.3 MB</div>
              </div>
              <button className="ghost">View</button>
            </div>
            <div className="doc-item">
              <div>
                <div className="doc-title">Evaluation Matrix.xlsx</div>
                <div className="doc-sub">Weighting details</div>
              </div>
              <button className="ghost">Download</button>
            </div>
            <div className="doc-item">
              <div>
                <div className="doc-title">Clarifications Log</div>
                <div className="doc-sub">3 supplier questions answered</div>
              </div>
              <button className="ghost">Open</button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="Evaluation matrix"
            subtitle="AI-assisted scoring model (happy path)"
            action={<button className="ghost">Edit matrix</button>}
          />
          <div className="table">
            <div className="table-row header">
              <div>Criterion</div>
              <div>Weight</div>
              <div>Notes</div>
            </div>
            {evaluationMatrix.map((row) => (
              <div key={row.criterion} className="table-row">
                <div className="table-title">{row.criterion}</div>
                <div>{row.weight}</div>
                <div className="table-sub">{row.notes}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <SectionHeader
            title="Governance"
            subtitle="Audit-ready controls"
          />
          <div className="governance">
            <div className="governance-item">
              <div className="governance-title">Approval workflow</div>
              <p>HOD approval required before RFQ issuance.</p>
            </div>
            <div className="governance-item">
              <div className="governance-title">Cut-off enforcement</div>
              <p>System locks submissions post cut-off with audit trail.</p>
            </div>
            <div className="governance-item">
              <div className="governance-title">Non-editable submissions</div>
              <p>Suppliers submit once; changes require new RFQ.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
