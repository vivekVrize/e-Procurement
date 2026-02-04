import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import RFQManagement from "./pages/RFQManagement.jsx";
import RFQDetails from "./pages/RFQDetails.jsx";
import Suppliers from "./pages/Suppliers.jsx";
import Opening from "./pages/Opening.jsx";
import Evaluation from "./pages/Evaluation.jsx";
import Award from "./pages/Award.jsx";
import Audit from "./pages/Audit.jsx";
import Access from "./pages/Access.jsx";
import Submission from "./pages/Submission.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/rfq" element={<RFQManagement />} />
      <Route path="/rfq/:id" element={<RFQDetails />} />
      <Route path="/suppliers" element={<Suppliers />} />
      <Route path="/opening" element={<Opening />} />
      <Route path="/evaluation" element={<Evaluation />} />
      <Route path="/award" element={<Award />} />
      <Route path="/audit" element={<Audit />} />
      <Route path="/access" element={<Access />} />
      <Route path="/submit" element={<Submission />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
