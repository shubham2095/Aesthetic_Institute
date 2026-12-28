import { NavLink } from "react-router";
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  Users,
  Settings,
  LogOut,
  FileText,
  Layout,
  MessageSquare,
  GraduationCap,
  CreditCard,
  Award,
} from "lucide-react";
import { useAuth } from '../auth';

export function Sidebar({ onClose }) {
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  const menuItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/courses", label: "Courses", icon: BookOpen },
    { path: "/conference-data", label: "Conference Data", icon: Calendar },
    { path: "/testimonials", label: "Testimonials", icon: Users },
    { path: "/alumni", label: "Alumni", icon: Award },
    { path: "/certificates", label: "Certificates", icon: GraduationCap },
    { path: "/blogs", label: "Blogs", icon: FileText },
    { path: "/hero-section", label: "Hero Section", icon: Layout },
    { path: "/inquiries", label: "Inquiries", icon: MessageSquare },
    {
      path: "/faccon-inquiries",
      label: "Faccon Inquiries",
      icon: GraduationCap,
    },
    { path: "/enrollments", label: "Enrollments", icon: Users },
    { path: "/payments", label: "Payments", icon: CreditCard },
    { path: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="w-72 h-screen bg-white border-r border-sidebar-border flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-30 relative">
      {/* Premium Logo Section */}
      <div className="px-8 py-10">
        <div className="flex flex-col gap-4 group cursor-pointer">
          <div className="relative">
            <div className="w-full py-4 px-2 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center transform transition-transform group-hover:scale-105 duration-500 overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}logo.webp`}
                alt="Aesthetic Institute of India"
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-white shadow-sm"></div>
          </div>
          <div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/80 mb-0.5 pl-1">
              Admin <span className="text-slate-400">Portal</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                isActive
                  ? "bg-primary text-white shadow-xl shadow-primary/25 translate-x-1"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-primary"
              }`
            }
          >
            <item.icon
              className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110`}
            />
            <span className="font-semibold text-[0.95rem] tracking-wide">
              {item.label}
            </span>
          </NavLink>
        ))}
      </nav>

      {/* Logout & Footer */}
      <div className="p-4 mt-auto">
        <div className="p-4 bg-slate-50/50 rounded-3xl border border-slate-100 mb-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 text-center">
            System Status
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-semibold text-slate-600">
              All Systems Operational
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-3 px-4 py-4 rounded-2xl transition-all duration-300 text-destructive font-bold hover:bg-destructive/5 hover:gap-4 w-full border border-transparent hover:border-destructive/10"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
