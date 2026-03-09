import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import QrGeneratorPage from "./pages/QrGeneratorPage";
import QrDashboardPage from "./pages/QrDashboardPage";
import QrRedirectPage from "./pages/QrRedirectPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/signup" element={<RegisterPage />} />
        <Route path="/generate" element={<ProtectedRoute><QrGeneratorPage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><QrDashboardPage /></ProtectedRoute>} />
        <Route path="/r/:shortCode" element={<QrRedirectPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
