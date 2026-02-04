export const rfqs = [
  {
    id: "RFQ-2026-1042",
    title: "Lift Maintenance Services",
    status: "Issued",
    valueRange: "$5,000 – $70,000",
    cutoff: "Feb 19, 2026 · 5:00 PM",
    owner: "Procurement Team",
    suppliersInvited: 8,
    submissions: 3,
  },
  {
    id: "RFQ-2026-1038",
    title: "Playground Safety Inspection",
    status: "Approved",
    valueRange: "$5,000 – $30,000",
    cutoff: "Feb 14, 2026 · 12:00 PM",
    owner: "Operations",
    suppliersInvited: 5,
    submissions: 0,
  },
  {
    id: "RFQ-2026-1029",
    title: "CCTV Replacement for Block A",
    status: "Closed",
    valueRange: "$20,000 – $65,000",
    cutoff: "Jan 28, 2026 · 5:00 PM",
    owner: "Facilities",
    suppliersInvited: 6,
    submissions: 6,
  },
];

export const steps = [
  "Draft RFQ",
  "Approval",
  "Invite Suppliers",
  "Supplier Submission",
  "Opening & Witness",
  "Evaluation",
  "Award & Close",
];

export const evaluationMatrix = [
  {
    criterion: "Compliance & Declarations",
    weight: "30%",
    notes: "ACRA, insurance, statutory declarations",
  },
  {
    criterion: "Pricing & Value",
    weight: "30%",
    notes: "Cost realism, scope coverage",
  },
  {
    criterion: "Capability & Track Record",
    weight: "25%",
    notes: "Past contracts, certifications",
  },
  {
    criterion: "Delivery Timeline",
    weight: "15%",
    notes: "Ability to meet required dates",
  },
];

export const auditEvents = [
  {
    time: "Feb 3, 2026 · 09:12 AM",
    actor: "Olivia Tan",
    action: "RFQ created",
    target: "RFQ-2026-1042",
  },
  {
    time: "Feb 3, 2026 · 11:02 AM",
    actor: "Daniel Lim",
    action: "Approval granted",
    target: "RFQ-2026-1042",
  },
  {
    time: "Feb 3, 2026 · 11:10 AM",
    actor: "System",
    action: "Invitations sent",
    target: "8 suppliers",
  },
  {
    time: "Feb 4, 2026 · 02:15 PM",
    actor: "System",
    action: "Supplier submission received",
    target: "Apex Elevators",
  },
];

export const suppliers = [
  { name: "Apex Elevators", email: "rfq@apexelevators.com" },
  { name: "Metro Lift Co.", email: "tenders@metrolift.com" },
  { name: "Ascend Services", email: "submissions@ascend.sg" },
  { name: "Orbital Maintenance", email: "rfq@orbitalmaint.com" },
];

export const submissions = [
  {
    supplier: "Apex Elevators",
    amount: "$42,800",
    received: "Feb 4, 2026 · 2:15 PM",
    status: "Locked",
    score: 86,
  },
  {
    supplier: "Metro Lift Co.",
    amount: "$45,500",
    received: "Feb 4, 2026 · 3:02 PM",
    status: "Locked",
    score: 81,
  },
  {
    supplier: "Ascend Services",
    amount: "$40,100",
    received: "Feb 5, 2026 · 10:45 AM",
    status: "Locked",
    score: 88,
  },
];

export const roles = [
  {
    role: "Procurement",
    access: "Create RFQs, invite suppliers, evaluate quotations",
  },
  {
    role: "Approver",
    access: "Review and approve RFQs and awards",
  },
  {
    role: "Witness",
    access: "Co-sign tender opening",
  },
  {
    role: "Admin",
    access: "User management and audit exports",
  },
];
