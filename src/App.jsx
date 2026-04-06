import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ConfigProvider } from './context/ConfigContext';
import { History } from 'lucide-react';

// Loading Component
const Loading = () => (
  <div className="h-screen w-full flex items-center justify-center bg-white text-blue-600 font-bold uppercase tracking-widest animate-pulse">
    Loading GLOBAL money Network...
  </div>
);

// Public screens (No lazy to show login fast)
import LoginScreen    from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import OtpVerifyScreen from './screens/OtpVerifyScreen';

// Layouts - Lazy Load
const AdminLayout    = lazy(() => import('./layouts/AdminLayout'));
const BorrowerLayout = lazy(() => import('./layouts/BorrowerLayout'));
const StaffLayout    = lazy(() => import('./layouts/StaffLayout'));
const AgentLayout    = lazy(() => import('./layouts/AgentLayout'));

// Staff screens
const StaffDashboard  = lazy(() => import('./screens/staff/LenderDashboard'));
const StaffBorrowers  = lazy(() => import('./screens/staff/LenderBorrowers'));
const StaffLoans      = lazy(() => import('./screens/staff/LenderLoans'));
const StaffDefaults   = lazy(() => import('./screens/staff/LenderDefaults'));
const StaffSearch     = lazy(() => import('./screens/staff/LenderSearch'));
const StaffProfile    = lazy(() => import('./screens/staff/LenderProfile'));
const StaffReferrals  = lazy(() => import('./screens/staff/LenderReferrals'));

// Admin screens
const AdminDashboard   = lazy(() => import('./screens/admin/AdminDashboard'));
const AdminStaff       = lazy(() => import('./screens/admin/AdminLenders'));
const AdminBorrowers   = lazy(() => import('./screens/admin/AdminBorrowers'));
const AdminAgents      = lazy(() => import('./screens/admin/AdminReferrals'));
const AdminLoans       = lazy(() => import('./screens/admin/AdminLoans'));
const AdminDefaults    = lazy(() => import('./screens/admin/AdminDefaults'));
const AdminAudit       = lazy(() => import('./screens/admin/AdminAudit'));
const AdminProfile     = lazy(() => import('./screens/admin/AdminProfile'));

// Borrower screens
const BorrowerDashboard = lazy(() => import('./screens/borrower/BorrowerDashboard'));
const BorrowerLoans     = lazy(() => import('./screens/borrower/BorrowerLoans'));
const BorrowerProfile   = lazy(() => import('./screens/borrower/BorrowerProfile'));
const BorrowerReferrals = lazy(() => import('./screens/borrower/BorrowerReferrals'));
const BorrowerCollateral = lazy(() => import('./screens/borrower/BorrowerCollateral'));
const LoanApplyForm     = lazy(() => import('./screens/borrower/LoanApplyForm'));

// Agent screens
const AgentDashboard    = lazy(() => import('./screens/agent/AgentDashboard'));
const AgentClients      = lazy(() => import('./screens/agent/AgentClients'));
const CommissionTracker = lazy(() => import('./screens/agent/CommissionTracker'));

// Shared components/Placeholders
import PaymentCalendar from './screens/shared/PaymentCalendar';
const AgentHistory = () => <div className="p-8 bg-white m-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
  <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
    <History size={32} />
  </div>
  <h2 className="text-xl font-bold text-slate-900 uppercase tracking-tight">No Payout History</h2>
  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-2 max-w-[200px] text-center">Your referral bonus history will appear here once processed.</p>
</div>;

// ── Route Guards ──────────────────────────────────────────────────────────────
function RequireRole({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) return <Navigate to="/login" replace />;
  return children;
}

function RootRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin')    return <Navigate to="/admin/dashboard"    replace />;
  if (user.role === 'staff')    return <Navigate to="/staff/dashboard"    replace />;
  if (user.role === 'borrower') return <Navigate to="/borrower/dashboard" replace />;
  if (user.role === 'agent')    return <Navigate to="/agent/dashboard"    replace />;
  return <Navigate to="/login" replace />;
}

// ── App ───────────────────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login"    element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/otp"      element={<OtpVerifyScreen />} />

        {/* Staff */}
        <Route path="/staff" element={<RequireRole role="staff"><StaffLayout /></RequireRole>}>
          <Route index                    element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard"         element={<StaffDashboard />} />
          <Route path="borrowers"         element={<StaffBorrowers />} />
          <Route path="loans"             element={<StaffLoans />} />
          <Route path="calendar"          element={<PaymentCalendar />} />
          <Route path="defaults"          element={<StaffDefaults />} />
          <Route path="search"            element={<StaffSearch />} />
          <Route path="profile"           element={<StaffProfile />} />
          <Route path="referrals"         element={<StaffReferrals />} />
        </Route>

        {/* Admin */}
        <Route path="/admin" element={<RequireRole role="admin"><AdminLayout /></RequireRole>}>
          <Route index                    element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard"         element={<AdminDashboard />} />
          <Route path="staff"             element={<AdminStaff />} />
          <Route path="borrowers"         element={<AdminBorrowers />} />
          <Route path="agents"            element={<AdminAgents />} />
          <Route path="loans"             element={<AdminLoans />} />
          <Route path="calendar"          element={<PaymentCalendar />} />
          <Route path="commission"        element={<CommissionTracker />} />
          <Route path="defaults"          element={<AdminDefaults />} />
          <Route path="settings"          element={<AdminAudit />} />
          <Route path="profile"           element={<AdminProfile />} />
        </Route>

        {/* Borrower */}
        <Route path="/borrower" element={<RequireRole role="borrower"><BorrowerLayout /></RequireRole>}>
          <Route index                    element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard"         element={<BorrowerDashboard />} />
          <Route path="apply"             element={<LoanApplyForm />} />
          <Route path="loans"             element={<BorrowerLoans />} />
          <Route path="collateral"        element={<BorrowerCollateral />} />
          <Route path="profile"           element={<BorrowerProfile />} />
          <Route path="referrals"         element={<BorrowerReferrals />} />
        </Route>

        {/* Agent */}
        <Route path="/agent" element={<RequireRole role="agent"><AgentLayout /></RequireRole>}>
          <Route index                    element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard"         element={<AgentDashboard />} />
          <Route path="clients"           element={<AgentClients />} />
          <Route path="earnings"          element={<CommissionTracker />} />
          <Route path="history"           element={<AgentHistory />} />
          <Route path="profile"           element={<BorrowerProfile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <Router>
      <ConfigProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ConfigProvider>
    </Router>
  );
}
