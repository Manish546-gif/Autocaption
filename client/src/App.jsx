import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider, useAuth } from "./lib/auth.jsx";
import Layout from "./components/Layout.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Clients from "./pages/Clients.jsx";
import UploadSetup from "./pages/UploadSetup.jsx";
import Processing from "./pages/Processing.jsx";
import Editor from "./pages/Editor.jsx";
import ExportScreen from "./pages/Export.jsx";
import Billing from "./pages/Billing.jsx";
import Gifts from "./pages/Gifts.jsx";
import AdminPanel from "./pages/admin/AdminPanel.jsx";
import ReviewPublic from "./pages/ReviewPublic.jsx";

function AppContent() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="spinner" style={{ width: 32, height: 32 }} />
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/app" replace /> : <Login />} />
      <Route path="/signup" element={user ? <Navigate to="/app" replace /> : <Signup />} />
      <Route path="/review/:token" element={<ReviewPublic />} />
      <Route
        path="/app"
        element={
          user ? <Layout /> : <Navigate to="/login" replace state={{ from: location }} />
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="clients" element={<Clients />} />
        <Route path="new" element={<UploadSetup />} />
        <Route path="projects/:projectId/processing" element={<Processing />} />
        <Route path="projects/:projectId/edit" element={<Editor />} />
        <Route path="projects/:projectId/export" element={<ExportScreen />} />
        <Route path="billing" element={<Billing />} />
        <Route path="gifts" element={<Gifts />} />
        <Route
          path="admin"
          element={
            user?.role === "super_admin" || user?.role === "support_admin" ? (
              <AdminPanel />
            ) : (
              <Navigate to="/app" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Route>
      <Route path="/" element={<Landing />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
