import { Outlet, Navigate } from "react-router";
import { Sidebar } from "@/components/admin/Sidebar";
import { Navbar } from "@/components/admin/Navbar";
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "react-router";

export function DashboardLayout() {
  const { isLoaded, isSignedIn } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on navigation (mobile)
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#F9FAFB]">
        <Loader2 className="w-10 h-10 animate-spin text-[#4F46E5]" />
      </div>
    );
  }

  if (!isSignedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#fafafa]">
      {/* Sidebar with mobile drawer logic */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 lg:relative lg:flex transition-transform duration-300 ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <Sidebar onClose={() => setIsSidebarOpen(false)} />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
        ></div>
      )}

      {/* Incorrect logic above, fixing in next step or now */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Abstract background blobs for premium feel */}
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none"></div>

        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
          <div className="max-w-7xl mx-auto space-y-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
