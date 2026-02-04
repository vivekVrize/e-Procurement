# Software Requirements Specification (SRS)
**Tender Document**
**Project:** Town Council e -Procurement System
**Date:** February 2, 2026
**Version:** 0.1 (Draft)

---

## 1. Introduction

### 1.1 Purpose

- The purpose of this Software Requirements Specification (SRS) document is to comprehensively define the functional, non -functional, architectural, and operational requirements for the design, development, and implementation of a secure, scalable, and compl iant e -Procurement system for the Town Council.
- The Town Council administers public housing estates comprising more than 60,000 dwelling units, commercial shops, and hawker stalls , and is therefore subject to stringent governance, auditability, and transparency requirements. This document serves as a single authoritative reference  for all stakeholders  including business users, technical teams, vendors, and auditors  by clearly articulating system behavior , assumptions, constraints, and boundaries.
- In addition to functional requirements, this document establishes:
- Expected user flows and feature -level behaviors
- Security, compliance, and audit expectations aligned with public -sector procurement standards
- Technology and hosting considerations, including cloud adoption rationale
- Explicit assumptions, exclusions, and future enhancement considerations to ensure clarity and risk mitigation throughout the project lifecycle

### 1.2 Scope

- The e -Procurement system will support the end -to-end procurement lifecycle , from supplier onboarding through quotation submission, secure opening, evaluation, and award, while ensuring efficiency, transparency, non -repudiation, and compliance with the Town Council’s Financial Rules and the Ministry of National Development (MND) e -Procurement Guidelines .
- The scope of the system includes, but is not limited to:
- Supplier Management
- Digital supplier onboarding using Singpass Business where applicable
- Manual data submission workflows where Singpass data is unavailable or incomplete
- Supplier approval, compliance tracking, and performance monitoring
- RFQ (Request for Quotation) Management
- Creation and publication of RFQs using standardized line -item structures
- Secure quotation submission with encryption and deadline enforcement
- Support for inviting both registered and non -registered suppliers
- Secure Opening, Evaluation, and Award
- Controlled quotation opening workflows enforcing segregation of duties
- Automated and AI -assisted bid comparison based on predefined criteria
- Transparent evaluation, recommendation, and award communication processes
- The system will be designed as a web -based, cloud -hosted solution , leveraging modern technologies to replace legacy procurement platforms. Integration points, data migration requirements, and advanced analytics capabilities will be explicitly defined or excluded based on confirmed requirements and stated assumptions within this document.
- Any functionality not explicitly described within this SRS shall be considered out of scope  for the initial implementation.

### 1.3 Definitions & Acronyms

| Term | Description |
| --- | --- |
| RFQ | Request for Quotation |
| MND | Ministry of National Development |
| GRC | Group Representation Constituency |
| RBAC | Role -Based Access Control |
| Singpass | Singapore Personal Access (National Digital Identity System) |
| UAT | User Acceptance Testing |

## 2. Overall Description

### 2.1 User Characteristics

- The system shall provide an intuitive, role -aware user experience tailored to the needs and responsibilities of two primary user groups:
- Town Council Staff Internal users operating at different organizational levels, including Procurement Officers, Approving Authorities, Witnessing Officers, Auditors, and System Administrators. These users require:
- Granular Role -Based Access Control (RBAC)  aligned with segregation -of- duties principles
- Secure authentication and authorization mechanisms
- Clear, guided workflows to support compliance -driven procurement activities
- Access to audit trails, reports, and historical records based on assigned roles
- Suppliers External vendors participating in Town Council procurement activities. These users require:
- A simple and guided onboarding experience using Singpass/MyInfo Business where available
- Fallback manual registration processes when automated data retrieval is not possible
- An intuitive interface for RFQ discovery, quotation submission, and status tracking
- Clear system feedback, notifications, and submission confirmations to ensure transparency
- The system design shall prioritize usability, accessibility, and consistency to accommodate users with varying levels of technical proficiency.

### 2.2 Hosting & Architecture Assumptions

- Hosting Assumption The solution will be hosted on a secure, private commercial cloud infrastructure such as Amazon Web Services (AWS)  or Microsoft Azure , and managed by the vendor. This approach is assumed to provide:

- Elastic scalability to handle varying procurement volumes
- High availability and fault tolerance
- Compliance with security, data protection, and public -sector governance requirements
- Technology Stack The system will be built using modern, standards -based web technologies , replacing legacy or monolithic “old school” procurement platforms that are difficult to scale, maintain, or secure.
- The assumed technology approach includes:
- A web -based, browser -accessible architecture  requiring no client -side installations
- Modular and service -oriented components to support maintainability and future extensibility
- Secure API -driven integration patterns to enable interoperability with external systems (where applicable)
- Cloud -native design principles, including stateless services, managed infrastructure, and automated scaling
- This modern technology stack is expected to deliver:
- Improved performance and responsiveness
- Enhanced security posture through up -to-date frameworks and patching practices
- Reduced operational overhead compared to legacy systems
- A foundation that supports future enhancements such as analytics, automation, and AI -assisted evaluation
- Specific technology selections, cost implications, and comparative advantages will be detailed in subsequent sections of this document, subject to confirmed requirements and constraints.

## 3. Functional Requirements

### 3.1 Module 1: Supplier Management

#### 3.1.1 Supplier Onboarding

- The system shall provide a secure, guided, and auditable supplier onboarding process to ensure only eligible and compliant vendors participate in Town Council procurements.
- Singpass Integration
- The system shall integrate with Singpass/MyInfo Business  to authenticate suppliers and retrieve available business information, subject to supplier consent.
- Auto -populated data may include (where available):
- ACRA -registered business name and UEN
- Business address and contact details
- Company status (active/struck -off)
- Retrieved data shall be displayed in read -only mode and clearly distinguished from manually entered fields.
- If certain required attributes are not available via Singpass/MyInfo Business, the system shall prompt the supplier to manually provide the missing information.
- Manual Registration (Fallback)
- The system shall provide a complete manual registration workflow for suppliers unable or unwilling to use Singpass/MyInfo Business.
- Manual registration shall require:
- Mandatory field completion
- Upload of supporting documents
- Explicit declaration of data accuracy
- Manual submissions shall be subject to additional verification during the approval process.
- Data Capture
- The system shall capture and store supplier -related information including, but not limited to:
- ACRA registration details
- BCA workheads and financial grades (where applicable)
- Relevant certifications, licenses, and compliance documents

- Bank and payment -related details (if required for downstream processes)
- Uploaded documents shall be validated for format, size, and completeness.
- Supplier Onboarding Flow (High Level):
- Supplier accesses the supplier portal
- Supplier selects onboarding method (Singpass/MyInfo Business or Manual)
- System retrieves or collects required data
- Supplier submits application
- Application enters Town Council review and approval workflow

#### 3.1.2 Supplier Database

- Approval Workflow
- All new supplier registrations shall require review and approval by authorized Town Council staff before activation.
- The approval workflow shall support:
- Approval
- Rejection with reasons
- Request for additional information
- All approval actions shall be logged with timestamp, user identity, and decision rationale.
- Supplier Status Management
- The system shall maintain supplier lifecycle statuses such as Pending, Approved, Suspended, and Deactivated.
- Only Approved suppliers shall be eligible to participate in RFQs.
- Performance Tracking
- The system shall track supplier performance and compliance indicators over time, including:
- Participation history
- Award outcomes
- Compliance with submission requirements
- Performance data shall be viewable by authorized staff and retained for audit and evaluation purposes.

### 3.2 Module 2: RFQ Management

#### 3.2.1 RFQ Creation

The system shall  enable authorized Town Council staff to create and manage RFQs in a structured and standardized manner.

- Standard Fields
- RFQs shall be created using standardized line -item fields such as:
- Description
- Quantity
- Unit Rate
- Total Amount
- The standardized structure shall enable automated comparison, evaluation, and reporting.
- RFQ Configuration
- Staff shall define key RFQ parameters including:
- Submission deadline and time
- Eligibility criteria
- Evaluation criteria and weightages (if applicable)
- Once published, critical RFQ parameters shall not be modifiable without proper authorization and audit logging.
- Invitations
- The system shall allow RFQ invitations to be sent via email to:
- Registered suppliers in the system
- Non -registered suppliers via secure invitation links
- Non -registered suppliers shall be required to complete supplier onboarding prior to quotation submission.
- RFQ Creation Flow (High Level):
- Staff creates RFQ
- System validates mandatory fields
- RFQ is published
- Invitations are issued to registered suppliers

#### 3.2.2 Submission Process

- Secure Submission
- Suppliers shall submit quotations electronically through the system.

- Upon submission, each quotation shall be automatically encrypted and logically locked.
- Encryption & Confidentiality
- Submitted quotations shall remain inaccessible to all users until the RFQ closing deadline has passed and the opening workflow is initiated.
- Integrity Controls
- The system shall not allow any modification, replacement, or withdrawal of quotations after submission.
- Any attempt to resubmit or alter data shall be rejected and logged.
- Audit Trail
- The system shall record a complete audit trail for each submission, including:
- Supplier identity
- Submission date and time
- IP address or system identifier
- Audit records shall be immutable and retained according to retention policies.

### 3.3 Module 3: Opening Ceremony & Evaluation

#### 3.3.1 Secure Opening (The “Two -User” Rule)

To ensure transparency and non -repudiation, the system shall enforce a controlled quotation opening process.

- Authorized Access
- Quotations may only be opened after the RFQ closing deadline.
- Only authorized officers approved by the Secretary shall be permitted to initiate the opening process.
- Witnessing Requirement
- The system shall enforce a “Two -User” rule whereby:
- One authorized officer initiates the opening
- A separate, independent Witnessing Officer digitally verifies and confirms the action
- Both actions must be completed before decryption occurs.

- Auditability
- The opening ceremony shall be fully logged, including identities of both officers, timestamps, and confirmation records.
- Opening Ceremony Flow (High Level):
- RFQ submission deadline passes
- Authorized officer initiates opening
- Witnessing officer verifies and approves
- System decrypts quotations

#### 3.3.2 Evaluation & Award

- AI-Assisted Comparison
- The system shall utilize AI -assisted mechanisms to compare standardized line -item data across all bids.
- A comparison matrix shall be generated to support objective evaluation.
- Recommendation Engine
- The system shall generate award recommendations based on predefined evaluation criteria, such as:
- Price competitiveness
- Compliance with RFQ requirements
- Recommendations shall be advisory and subject to human review and approval.
- Evaluation Controls
- Evaluators shall only have access to quotations after the official opening process is completed.
- Evaluation actions and decisions shall be logged for audit purposes.
- Communication
- Upon final decision, the system shall notify all participating suppliers of outcomes, including:
- Award notification to successful supplier(s)
- Rejection notifications to unsuccessful suppliers
- Communications shall be time -stamped and archived.

## 4. Non -Functional Requirements

### 4.1 Security & Compliance

The system shall be designed with security -by-design and defense -in-depth principles , ensuring confidentiality, integrity, availability, and non -repudiation throughout the e - procurement lifecycle.

- Regulatory & Standards Compliance
- The system must comply with ISO/IEC 27001  information security management standards, including documented policies, access controls, risk management, and incident handling procedures.
- Full compliance with the Personal Data Protection Act (PDPA)  is mandatory, including consent management, purpose limitation, data minimization, and secure disposal of personal data.
- The system shall strictly adhere to Ministry of National Development (MND) e -Procurement Guidelines , particularly requirements relating to authentication, authorization, confidentiality, and non -repudiation.
- Authentication & Access Control
- Strong authentication mechanisms shall be enforced for all users, including:
- Singpass -based authentication for suppliers where applicable
- Secure login mechanisms for Town Council staff
- Role -Based Access Control (RBAC)  shall be implemented to ensure users can only access functions and data relevant to their assigned roles.
- Segregation of duties shall be enforced, particularly for sensitive actions such as RFQ creation, bid opening, evaluation, and award.
- Data Security & Encryption
- All data in transit shall be protected using industry -standard encryption protocols (e.g., TLS).
- Sensitive data at rest, including quotations and supplier information, shall be encrypted using strong encryption algorithms.
- RFQ submissions shall be encrypted immediately upon receipt and remain inaccessible until authorized opening procedures are completed.
- Non -Repudiation & Integrity Controls
- The system shall ensure non -repudiation through:
- Strong user authentication
- Immutable audit logs
- Time -stamped records of all critical actions

- Submitted quotations shall be tamper -proof, and any unauthorized modification attempts shall be prevented and logged.
- Secure Opening & Evaluation Controls
- Enforcement of the “Two -User Rule” for quotation opening to prevent unilateral access.
- Decryption of bids shall only occur after deadline expiry and successful dual authorization.
- Evaluators shall not have access to bids prior to official opening.
- Audit Logging & Monitoring
- Comprehensive audit logs shall be generated for all system activities, including:
- User logins and logouts
- Data creation, modification, and access
- RFQ publication, submission, opening, evaluation, and award actions
- Audit logs shall be:
- Immutable and protected from alteration
- Retained according to regulatory and contractual requirements
- Periodic audit reports shall be available to authorized auditors and administrators.
- Application & Infrastructure Security
- The system shall be protected against common web application threats, including:
- SQL injection
- Cross -site scripting (XSS)
- Cross -site request forgery (CSRF)
- Regular vulnerability assessments and security patching shall be performed.
- Administrative and privileged access shall be strictly limited and monitored.
- Incident Management & Recovery
- Security incidents shall be logged, tracked, and handled in accordance with defined incident response procedures.
- The system shall support backup, recovery, and rollback mechanisms to minimize impact from security or operational incidents.
- Realtime alerts will be generated in case of security breach

### 4.2 Performance & Reliability

- Availability & Uptime
- The system shall maintain a minimum availability of 99% during defined support hours , excluding scheduled maintenance windows.
- High -availability architecture shall be employed to reduce single points of failure.
- Performance & Scalability
- The system shall support concurrent access by multiple suppliers and staff users without degradation of performance.
- Response times for critical actions (login, submission, opening) shall meet acceptable service thresholds.
- Data Retention & Disposal
- Procurement records, audit logs, and transactional data shall be securely retained for the contractually defined retention period (TBD), in accordance with regulatory requirements.
- Upon expiry of the retention period, data shall be securely disposed of using irreversible deletion methods.
- Access to archived data shall be restricted to authorized personnel only.

## 5. Project Uncertainties (Request for Information)

The following items are currently undefined at the time of drafting this SRS and require clarification from the Town Council in order to finalize the project scope, delivery plan, effort estimation, and commercial proposal. These uncertainties may have a d irect impact on system design, implementation timeline, complexity, and overall project cost.

#### Staff User Count

a. The exact number of Town Council staff requiring system access and user licenses (referenced as Item 1f in the Price Schedule) is currently indicated as “N.A.”. b. Clarification is required on: i. Number of active staff users by role (e.g., Officers, Approvers, Auditors, Administrators) ii. Expected concurrency levels

c. This information is necessary to accurately size infrastructure, licensing, access control configurations, and ongoing support arrangements.

#### Integration Specifics

d. The RFQ does not specify which external IT systems require integration with the e -Procurement platform. Potential systems may include: i. Financial or accounting systems ii. ERP platforms iii. Document management or reporting systems e. Clarification is required on: i. Systems involved ii. Scope and frequency of data exchange iii. Preferred integration standards or protocols f. Until explicitly confirmed, all third -party system integrations are assumed to be out of scope  for the initial implementation.

#### Data Migration

g. It is currently unclear whether historical data from legacy systems is required to be migrated into the new e -Procurement platform. h. Current Assumption: i. No historical data migration will be performed for procurement records related to dwelling units, commercial shops, or hawker stalls . i. If data migration is later required, clarification will be needed on: i. Data sources, structure, and volume ii. Data quality and validation requirements iii. Legal or audit obligations for historical data accessibility j. Any requirement to migrate historical procurement data  shall be treated as a separate scope item subject to revised estimation and approval. Go-Live Deadline k. The RFQ does not specify a mandatory project completion or system go -live date. l. Clarification is required on: i. Target go -live date ii. Phased, pilot, or full -scale rollout expectations iii. UAT duration and acceptance criteria m. This information is essential for defining the project schedule, resource allocation, and risk mitigation strategy.

# Workflow Diagrams

```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "fontFamily": "Inter, ui-sans-serif, system-ui",
    "fontSize": "16px",
    "primaryColor": "#E3F2FD",
    "primaryBorderColor": "#1E88E5",
    "secondaryColor": "#F3E5F5",
    "secondaryBorderColor": "#8E24AA",
    "tertiaryColor": "#E8F5E9",
    "tertiaryBorderColor": "#2E7D32",
    "lineColor": "#455A64"
  },
  "flowchart": {"curve": "basis", "nodeSpacing": 50, "rankSpacing": 70}
}}%%

flowchart TB
  subgraph Supplier_Vendor["Supplier / Vendor"]
    direction TB
    S1(["Receive RFQ Invite Email"]):::supplier
    S2{"Already registered?"}:::decision
    S3(["Supplier Onboarding<br/>Singpass/MyInfo Business"]):::supplier
    S4(["Manual Registration<br/>Upload docs/certs"]):::supplier
    S5(["Await Approval<br/>(System: Pending)"]):::system
    S6(["Supplier Approved<br/>(System: Active)"]):::system
    S7(["Access RFQ Details<br/>Supplier Portal"])
    S8(["Prepare Quotation<br/>(Line items)"]):::supplier
    S9(["Submit Quotation"]):::supplier
    S10(["Quotation Encrypted & Locked<br/>(System)"]):::system
    S11(["Receive Award / Rejection Notice"]):::supplier

    S1 --> S2
    S2 -- "Yes" --> S6
    S2 -- "No" --> S3 --> S5
    S2 -- "No" --> S4 --> S5
    S5 --> S6 --> S7 --> S8 --> S9 --> S10
  end

  subgraph Town_Council_Staff["Town Council Staff"]
    direction TB
    A(["Create RFQ<br/>(Procurement Officer)"]):::staff
    B(["Validate RFQ fields<br/>(System checks)"]):::staff
    C{"Approval required?"}:::decision
    D(["Approve RFQ<br/>(Approving Authority)"]):::staff
    E(["Publish RFQ<br/>(System)"]):::system
    F(["Send Invitations<br/>(registered + non-registered suppliers)"]):::system
    G(["RFQ Closed at Deadline<br/>(System scheduled close)"]):::system
    H(["Initiate Bid Opening<br/>(Authorized Officer)"]):::staff
    I(["Witness Verification<br/>(Witnessing Officer)"]):::staff
    J(["Decrypt & Open Bids<br/>(System after 2-user rule)"]):::system
    K(["Evaluate Bids<br/>(Evaluation Committee)"]):::staff
    L(["AI-Assisted Comparison<br/>(Comparison Matrix)"]):::ai
    M(["Recommend Award<br/>(Evaluation Committee)"]):::staff
    N(["Final Approval<br/>(Secretary / Approver)"]):::staff
    O(["Notify Outcome<br/>(System)"]):::system

    A --> B --> C
    C -- "Yes" --> D --> E
    C -- "No" --> E
    E --> F --> G --> H --> I --> J --> K --> L --> M --> N --> O
  end

  F --> S1
  D --> S6
  S10 -.-> H
  O --> S11

  classDef staff fill:#E3F2FD,stroke:#1E88E5,stroke-width:1.8px,color:#0D47A1;
  classDef supplier fill:#E8F5E9,stroke:#2E7D32,stroke-width:1.8px,color:#1B5E20;
  classDef system fill:#FFF8E1,stroke:#F9A825,stroke-width:1.8px,color:#6D4C41;
  classDef decision fill:#F3E5F5,stroke:#8E24AA,stroke-width:1.8px,color:#4A148C;
  classDef ai fill:#FFE0B2,stroke:#FB8C00,stroke-width:1.8px,color:#E65100;

  style Town_Council_Staff fill:#FFFFFF,stroke:#90A4AE,stroke-width:1.2px,rx:8,ry:8
  style Supplier_Vendor fill:#FFFFFF,stroke:#90A4AE,stroke-width:1.2px,rx:8,ry:8
```




## 6. Technology  Comparison & Cost Optimization

## 1. Technology  Comparison (Frontend & Backend Options)

### 1.1 Frontend Technology  Comparison

Criteria  Next.js (Preferred)  React.js (SPA only) Architecture  Hybrid (SSR + CSR + API -friendly)  Client -side only Performance  Better initial load & controlled data fetching  Depends heavily on client and APIs Security  Supports server -side enforcement, middleware  Mostly client -side enforcement Maintainability  Structured routing, conventions  More flexibility, less structure Scalability  Well -suited for large role -based systems  Requires more custom handling Suitability for e - Procurement  High (Preferred)  Medium Decision Rationale: Next.js is preferred due to its structured architecture, performance control, and better security enforcement , which are critical for a public -sector e -Procurement system handling sensitive RFQ data.

### 1.2 Backend API Technology Comparison

Criteria  Node.js (NestJS / Express)  Java (Spring Boot) Development Speed  Faster  Moderate Enterprise Maturity  Medium–High  Very High Security Frameworks  Good (requires discipline)  Excellent (built -in patterns) Scalability  High  High Suitability for AI & APIs  Excellent  Good Long -term Governance  Medium  High Operational Complexity  Lower  Higher

Guidance:

- Node.js  is suitable for faster delivery and API -centric workflows.
- Spring Boot  is suitable for stricter enterprise governance and long -term maintainability. Both options meet security and compliance needs; final selection may be confirmed during solution design.

## 2. Cost Control  & Optimization  Strategy (AWS)

The following best practices will be applied to control operational costs while maintaining security, performance, and compliance on Amazon Web Services (AWS) .

### 2.1 Compute Cost Optimization

Use auto -scaling ECS Fargate services  to scale down during non -peak hours

- Separate services for:
- Frontend runtime
- Backend APIs
- Background jobs
- Apply CPU and memory right -sizing  based on actual usage Benefit: Avoids over -provisioning while supporting peak RFQ submission periods.

### 2.2 Caching Strategy  (High Impact for Cost & Performance)

- Use Redis (ElastiCache)  to cache:
- RFQ listings
- Supplier master data
- Reference and configuration data
- Apply TTL -based invalidation for RFQs and supplier updates Benefits:

- Reduces database load
- Improves response time for thousands of concurrent users
- Lowers RDS scaling costs

### 2.3 Database Cost Optimization

Use RDS PostgreSQL with Multi -AZ only for production

- Apply:
- Read replicas only if needed
- Query optimisation and indexing
- Archive older procurement records to S3 (if permitted by policy) Benefit: Balances audit compliance with cost efficiency.

### 2.4 Logging & Audit  Cost Management

- Centralise  logs using CloudWatch
- Apply:
- Short retention for application logs
- Longer retention for audit -critical logs
- Enable CloudTrail selectively for governance -relevant actions Benefit: Prevents uncontrolled log storage costs while preserving auditability.

### 2.5 Security Cost Optimisation

- Use AWS WAF managed rules  instead of custom rules where possible
- Centralise secrets in Secrets Manager
- Use KMS  for shared encryption keys instead of per -service custom encryption Benefit: Strong security posture with predictable, managed pricing.

## 3. Example Monthly Cost Breakdown (Contextualised)

Production Environment  (Indicative) Category  Description  Estimated Monthly Cost (SGD) Compute  ECS Fargate (Frontend + APIs)  800 – 1,200 Network  ALB + CloudFront  250 – 350 Security  WAF + KMS + Secrets  100 – 180 Database  RDS PostgreSQL (Multi -AZ) 450 – 700 Cache  Redis (ElastiCache)  120 – 250 Storage  S3 (documents, exports)  50 – 100 Observability  Logs, metrics, audit trails  80 – 150 Estimated Total: ➡ ~1,800 to 2,800 SGD per month Additional environments (UAT, DR, Sandbox) may add 30–60% extra cost  depending on availability and retention requirements.

## 4. Why This Architecture  Is Cost -Efficient for e -Procurement

- Scales only when RFQs are active
- Cache -first design for heavy read traffic
- Database protected from spikes
- Logs and audits controlled by policy
- Security is managed, not custom -built

#### AI-Enabled RFQ to Bid Award Flow (Governed & Secure)

## 1. AI Design Principles

- Security, compliance and scalability will be enhanced with the use of AI using the below AI design

#### Where AI Is Used in the End -to-End Flow

#### Summary View

| Phase | AI Usage | Purpose |
| --- | --- | --- |
| RFQ Creation | AI Guidance | Improve clarity & completeness |
| Supplier Onboarding | AI Validation | Detect missing/inconsistent data |
| Submission Phase | AI Validation | Anomaly detection |
| Post -Opening | AI Analysis | Faster, fairer evaluation |
| Award Stage | AI Insights | Decision support only |

- AI is used only as a decision -support tool
- AI does not :
- Open bids
- Modify bids
- Auto-award contracts
- All AI outputs are:
- Explainable
- Reviewable
- Overrideable  by authorized staff
- AI operates only on decrypted data after official opening
- AI models do not train on supplier data  unless explicitly approved AI-Enhanced User Flow (Step -by-Step) RFQ Creation (AI -Assisted, Not Mandatory) Actors:  Procurement Officer AI Role:  Assistive

#### AI Capabilities

- Suggests:
- RFQ description clarity improvements
- Standardised line -item structures
- Missing mandatory fields based on past RFQs
- Flags:

- Ambiguous wording
- Inconsistent quantities or pricing units Controls
- AI suggestions are optional
- Officer retains full control
- All changes require manual confirmation Benefit:  Higher -quality RFQs, fewer supplier clarifications Security:  No supplier data involved

#### Supplier Onboarding & Validation (AI -Assisted Checks)

Actors:  Supplier, Town Council Staff AI Role:  Validation support

#### AI Capabilities

- Highlights:
- Missing documents
- Expired certifications
- Inconsistencies between Singpass/MyInfo  and uploaded data
- Suggests follow -up actions for reviewers Controls
- AI does not auto -approve
- Final approval remains manual
- AI outputs are advisory only Benefit:  Faster onboarding, fewer errors Security:  AI sees only submitted onboarding data Quotation Submission ( AI assisted validation ) Actors:  Supplier AI Role:  Anomaly Detection

#### Why AI Is Here

- Quotations are:
- AI will check for unusually large/small amount bids
- Submission of alternate bid without main bid
- Submission of bids by blacklisted or invalid suppliers Benefit:  Eliminates fairness and confidentiality risks Security:  Strong non -repudiation Ongoing compliance and performance tracking  (AI assisted alerts) Actors:  Supplier AI Role:  Flagging alerts
- Periodic spawning of supplier data through singpass/myinfo to ensure credibility of supplier still in good faith
- AI will detect and alert  in case of non -compliance

#### Secure Opening Ceremony (No AI Involvement)

Actors:  Authorized Officer, Witnessing Officer AI Role:    None

- Two-User Rule enforced
- Decryption happens only after human authorization Critical:  AI cannot trigger, bypass, or observe bid opening Post -Opening Evaluation (AI -Enabled) Actors:  Evaluation Committee AI Role:  Analytical support

#### AI Capabilities

- Generates:
- Line-item comparison matrices
- Price rankings
- Outlier detection (unusually low/high bids)
- Flags:
- Non-compliance with RFQ requirements

- Missing or inconsistent pricing entries

#### What AI Does NOT Do

- Select winner
- Override evaluation criteria
- Modify supplier data Controls
- Evaluators see:
- Raw data
- AI insights side -by-side
- Every AI recommendation includes:
- Explanation
- Source fields used Benefit:  Faster, fairer, more consistent evaluations Security:  AI runs in secured backend after official opening

#### Compliance Alignment

- Supports MND fairness & transparency principles
- Aligns with ISO 27001 (controlled processing)
- PDPA -compliant (purpose -limited usage)
