import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

// Pages
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import AuthCallback from './pages/AuthCallback';
import Dashboard from './pages/Dashboard';
import UploadDiagram from './pages/UploadDiagram';
import Metrics from './pages/Metrics';
import SmellDetection from './pages/SmellDetection';
import RefactorSuggestions from './pages/RefactorSuggestions';
import AIPrompt from './pages/AIPrompt';
import AIComparison from './pages/AIComparison';
import QualityAnalysis from './pages/QualityAnalysis';
import Reports from './pages/Reports';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import RuleManagement from './pages/admin/RuleManagement';
import SystemLogs from './pages/admin/SystemLogs';
import AdminReports from './pages/admin/AdminReports';

// ── User layout (with sidebar) ────────────────────────────────────────
const Layout = ({ children }) => (
  <div className="flex h-screen bg-[#F8FAFC] font-sans text-gray-900">
    <Sidebar />
    <div className="flex-1 flex flex-col overflow-hidden pl-[260px]">
      <main className="flex-1 overflow-x-hidden overflow-y-auto">
        {children}
      </main>
    </div>
  </div>
);

const App = () => {
  return (
    <Router>
      {/*
              AuthProvider must be inside Router because it uses useNavigate.
            */}
      <AuthProvider>
        <Routes>
          {/* ── Public routes ──────────────────────────────── */}
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />

          {/* OAuth callback — public but handled by AuthCallback */}
          <Route path="/auth/callback" element={<AuthCallback />} />

          {/* ── Protected user routes ──────────────────────── */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout><Dashboard /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <Layout><UploadDiagram /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/metrics"
            element={
              <ProtectedRoute>
                <Layout><Metrics /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/smells"
            element={
              <ProtectedRoute>
                <Layout><SmellDetection /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/refactoring"
            element={
              <ProtectedRoute>
                <Layout><RefactorSuggestions /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/ai-prompt"
            element={
              <ProtectedRoute>
                <Layout><AIPrompt /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/ai-comparison"
            element={
              <ProtectedRoute>
                <Layout><AIComparison /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/quality"
            element={
              <ProtectedRoute>
                <Layout><QualityAnalysis /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <Layout><Reports /></Layout>
              </ProtectedRoute>
            }
          />

          {/* ── Admin-only routes ──────────────────────────── */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout><AdminDashboard /></AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout><UserManagement /></AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/rules"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout><RuleManagement /></AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/logs"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout><SystemLogs /></AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute adminOnly>
                <AdminLayout><AdminReports /></AdminLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
};

export default App;
