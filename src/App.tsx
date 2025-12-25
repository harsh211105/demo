import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  LayoutDashboard,
  Sprout,
  Droplets,
  TrendingUp,
  Tractor,
  Menu,
  Bell,
  Mic,
  Search,
  LogOut,
} from "lucide-react";
import "./App.css";

// --- Import your pages here ---
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Onboarding from "./pages/Onboarding";
import LoginPage from "./pages/Login";
import { ToastContainer } from "react-toastify";
// For now, these are placeholder components.
// You will replace them with your actual Dashboard.tsx, Crops.tsx code later.
// --- The Layout Component (Sidebar + Navbar) ---
const DashboardLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* B. DYNAMIC CONTENT BODY */}
      <ToastContainer />
      <main className="flex-1 bg-slate-50 overflow-auto">
        {/* This <Outlet /> is where the 'children' routes (DashboardHome, CropsPage, etc.) get rendered */}
        <Outlet />
      </main>
    </div>
  );
};

// --- Main App Component with Routing Rules ---
function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes (No Sidebar) */}
        <Route path="/" element={<Landing />} />

        {/* Protected App Routes (With Sidebar) */}
        <Route path="/app" element={<DashboardLayout />}>
          {/* Default page when visiting /app */}
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="onboarding" element={<Onboarding />} />
          <Route path="login" element={<LoginPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
