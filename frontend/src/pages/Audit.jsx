import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { auditEvents } from "../data/mock.js";

export default function Audit() {
  return (
    <Layout
      title="Audit Log"
      actions={
        <div className="action-row">
          <button className="ghost">Filter</button>
          <button className="primary">Export report</button>
        </div>
      }
    >
      <div className="card">
        <SectionHeader
          title="Immutable activity log"
          subtitle="Who did what and when"
        />
        <div className="audit-list">
          {auditEvents.map((event, index) => (
            <div key={`${event.time}-${index}`} className="audit-item">
              <div className="audit-time">{event.time}</div>
              <div>
                <div className="audit-title">{event.action}</div>
                <div className="audit-sub">
                  {event.actor} · {event.target}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="RFQ lifecycle history"
            subtitle="Complete version trace"
          />
          <div className="history">
            <div>
              <div className="history-title">RFQ created</div>
              <p>Version 1 created by procurement.</p>
            </div>
            <div>
              <div className="history-title">Approval recorded</div>
              <p>HOD approval and remarks captured.</p>
            </div>
            <div>
              <div className="history-title">RFQ issued</div>
              <p>Invitations sent to suppliers.</p>
            </div>
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="Compliance exports"
            subtitle="Regulatory-ready reports"
          />
          <div className="export-list">
            <button className="ghost">Tender opening log</button>
            <button className="ghost">Evaluation summary</button>
            <button className="ghost">Award justification</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
