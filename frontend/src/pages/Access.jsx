import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { roles } from "../data/mock.js";

export default function Access() {
  return (
    <Layout
      title="User & Access Management"
      actions={
        <div className="action-row">
          <button className="ghost">Add user</button>
          <button className="primary">Update roles</button>
        </div>
      }
    >
      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="Role-based access"
            subtitle="Segregation of duties"
          />
          <div className="table">
            <div className="table-row header">
              <div>Role</div>
              <div>Access scope</div>
            </div>
            {roles.map((role) => (
              <div key={role.role} className="table-row">
                <div className="table-title">{role.role}</div>
                <div className="table-sub">{role.access}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="Conflict checks"
            subtitle="Auto-detected role conflicts"
          />
          <div className="conflict">
            <div>
              <div className="conflict-title">Evaluator vs Witness</div>
              <p>System blocks overlapping assignments.</p>
            </div>
            <div>
              <div className="conflict-title">Approver vs Initiator</div>
              <p>Approval requires independent officer.</p>
            </div>
            <button className="ghost">View policy</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
