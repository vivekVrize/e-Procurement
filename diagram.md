
```mermaid
flowchart TD

    A[User Requests Quotation<br/>$5K–$69,999] --> B{HOD Approval}
    B -- No --> A
    B -- Yes --> C[Create RFQ in System<br/>Generate RFQ Number]

    C --> D[Procurement Prepares RFQ<br/>Send Invitations to Suppliers]

    D --> E{Clarification Questions<br/>Before Cut-off?}
    E -- Yes --> D
    E -- No --> F[Suppliers Submit Quotations<br/>Before Cut-off]

    F --> G[Mandatory Compliance<br/>ACRA + Declarations]
    G --> H[System Encrypts & Locks Submissions]

    H --> I[Authorized Officer Initiates Opening]
    I --> J[Witnessing Officer Confirms]
    J --> K[System Decrypts Quotations]

    K --> L[Procurement Performs<br/>Diligence Check]
    L --> M[Generate Provisional<br/>Quotation Result]

    M --> N[User Evaluates & Inputs<br/>Justification]
    N --> O{PO & LOA Approval}

    O -- No --> N
    O -- Yes --> P[Prepare PO & LOA]

    P --> Q[Notify Awarded Supplier]
    P --> R[Notify Unsuccessful Suppliers]

    Q --> S[RFQ Closed]
    R --> S

```
