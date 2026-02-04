export default function StatusChip({ status }) {
  const map = {
    Draft: "chip",
    Approved: "chip warning",
    Issued: "chip info",
    Closed: "chip success",
    Locked: "chip neutral",
  };
  return <span className={map[status] || "chip"}>{status}</span>;
}
