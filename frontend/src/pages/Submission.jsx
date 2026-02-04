export default function Submission() {
  return (
    <div className="submission-page">
      <div className="submission-card">
        <div className="submission-header">
          <div className="logo-mark">TC</div>
          <div>
            <div className="submission-title">Tender Submission</div>
            <div className="submission-sub">
              RFQ-2026-1042 · Lift Maintenance Services
            </div>
          </div>
        </div>
        <div className="submission-alert">
          One-time submission only. Please verify details before submitting.
        </div>
        <div className="form-grid">
          <label>
            Company name
            <input placeholder="Apex Elevators" />
          </label>
          <label>
            Primary contact
            <input placeholder="Name and designation" />
          </label>
          <label>
            Email
            <input placeholder="rfq@company.com" />
          </label>
          <label>
            Quotation amount
            <input placeholder="$40,100" />
          </label>
          <label className="full">
            Upload quotation documents
            <div className="upload">
              <div>
                <div className="upload-title">Drop files here</div>
                <div className="upload-sub">PDF, XLS, DOCX supported</div>
              </div>
              <button className="ghost">Browse</button>
            </div>
          </label>
          <label className="full">
            Mandatory declarations
            <textarea
              rows="4"
              placeholder="ACRA registration number, compliance declarations"
            />
          </label>
          <div className="form-actions">
            <button className="ghost">Save draft</button>
            <button className="primary">Submit quotation</button>
          </div>
        </div>
      </div>
      <div className="submission-footer">
        Need help? Email procurement@towncouncil.gov.sg
      </div>
    </div>
  );
}
