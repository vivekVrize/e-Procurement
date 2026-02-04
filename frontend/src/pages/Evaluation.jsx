import Layout from "../components/Layout.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { submissions, evaluationMatrix } from "../data/mock.js";

export default function Evaluation() {
  return (
    <Layout
      title="Evaluation & Comparison"
      actions={
        <div className="action-row">
          <button className="ghost">Download submissions</button>
          <button className="primary">Generate ranking</button>
        </div>
      }
    >
      <div className="grid two">
        <div className="card">
          <SectionHeader
            title="AI ranking"
            subtitle="Auto-score based on evaluation matrix"
          />
          <div className="rank-list">
            {submissions
              .slice()
              .sort((a, b) => b.score - a.score)
              .map((submission, index) => (
                <div key={submission.supplier} className="rank-item">
                  <div className="rank-index">#{index + 1}</div>
                  <div>
                    <div className="rank-title">{submission.supplier}</div>
                    <div className="rank-sub">Score {submission.score}</div>
                  </div>
                  <div className="rank-value">{submission.amount}</div>
                </div>
              ))}
          </div>
          <div className="rank-actions">
            <button className="ghost">Add evaluator remarks</button>
            <button className="primary">Confirm shortlist</button>
          </div>
        </div>
        <div className="card highlight">
          <SectionHeader
            title="Evaluation matrix"
            subtitle="Weighting used for AI ranking"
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
      </div>

      <div className="card">
        <SectionHeader
          title="Side-by-side comparison"
          subtitle="Key quotation parameters"
        />
        <div className="comparison">
          {submissions.map((submission) => (
            <div key={submission.supplier} className="comparison-card">
              <div className="comparison-title">{submission.supplier}</div>
              <div className="comparison-value">{submission.amount}</div>
              <div className="comparison-row">
                <span>Compliance</span>
                <span>Complete</span>
              </div>
              <div className="comparison-row">
                <span>Timeline</span>
                <span>14 weeks</span>
              </div>
              <div className="comparison-row">
                <span>Notes</span>
                <span>Meets all requirements</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
