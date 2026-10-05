import React, { useState } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate
} from 'react-router-dom';

import { useAuth } from './context/AuthContext';

import Sidebar from './components/Sidebar';
import VolunteerLayout from './components/VolunteerLayout';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AffectedAreas from './pages/AffectedAreas';
import Volunteers from './pages/Volunteers';
import Resources from './pages/Resources';
import HelpRequests from './pages/HelpRequests';
import RequestHelp from './pages/RequestHelp';
import RegisterVolunteer from './pages/RegisterVolunteer';
import VolunteerDashboard from './pages/VolunteerDashboard';

import { Search, Bell, ArrowLeft, Menu, User } from 'lucide-react';

/* ================= ADMIN LAYOUT ================= */

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} />;
  }

  const isMainDashboard = location.pathname === '/admin';

  return (
    <div className="flex min-h-screen bg-slate-50">
      {isSidebarOpen && <Sidebar />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors lg:hidden"
            >
              <Menu size={20} />
            </button>

            {!isMainDashboard && (
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm font-bold"
              >
                <ArrowLeft size={18} /> Back
              </button>
            )}

            <div className="relative max-w-md w-full hidden md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                className="w-full pl-12 pr-4 py-3 bg-slate-100 rounded-2xl text-sm font-bold"
                placeholder="Search..."
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Bell size={20} />
            <div>
              <p className="text-sm font-black">{user?.name}</p>
              <p className="text-[10px] text-blue-600 font-black uppercase">
                {user?.role}
              </p>
            </div>
            <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
              <User />
            </div>
          </div>
        </header>

        <main className="p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
};

/* ================= PROTECTED ================= */

const ProtectedAdminRoute = ({ children }: any) => {
  const { user } = useAuth();
  if (user?.role !== 'Admin') return <Navigate to="/" />;
  return children;
};

const ProtectedVolunteerRoute = ({ children }: any) => {
  const { user } = useAuth();
  if (user?.role !== 'Volunteer') return <Navigate to="/" />;
  return children;
};

/* ================= ROUTES ================= */

const App = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<RegisterVolunteer />} />
      <Route path="/request-help" element={<RequestHelp />} />

      {/* Volunteer */}
      <Route
        path="/volunteer-dashboard"
        element={
          <ProtectedVolunteerRoute>
            <VolunteerLayout>
              <VolunteerDashboard />
            </VolunteerLayout>
          </ProtectedVolunteerRoute>
        }
      />

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout><Dashboard /></AdminLayout>} />
      <Route path="/admin/areas" element={<AdminLayout><AffectedAreas /></AdminLayout>} />
      <Route path="/admin/volunteers" element={<AdminLayout><ProtectedAdminRoute><Volunteers /></ProtectedAdminRoute></AdminLayout>} />
      <Route path="/admin/resources" element={<AdminLayout><ProtectedAdminRoute><Resources /></ProtectedAdminRoute></AdminLayout>} />
      <Route path="/admin/requests" element={<AdminLayout><ProtectedAdminRoute><HelpRequests /></ProtectedAdminRoute></AdminLayout>} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default App;
