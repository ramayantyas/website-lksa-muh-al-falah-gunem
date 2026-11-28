import { Navigate, Route, Routes } from "react-router-dom";
import PublicSite from "./pages/PublicSite";
import AdminApp from "./pages/admin/AdminApp";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route path="/admin-lksa/*" element={<AdminApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
