import { Search, Menu } from "lucide-react";
import { useAuth } from '@/context/AuthContext';

export function Navbar({ onMenuClick }) {
  const { user } = useAuth();

  return (
    <div className="h-20 bg-white/80 backdrop-blur-md border-b border-sidebar-border px-4 md:px-8 flex items-center justify-between sticky top-0 z-20 transition-all duration-300 shadow-sm shadow-[#4F46E5]/0">
      {/* Mobile Menu Toggle */}
      <button
        onClick={onMenuClick}
        className="p-2.5 mr-4 hover:bg-slate-100 rounded-xl lg:hidden text-slate-600 transition-colors"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Search Bar Refined */}
      <div className="flex-1 max-w-xl group hidden sm:block">
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 group-focus-within:text-primary">
            <Search className="w-5 h-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            placeholder="Search for courses, students, or blogs..."
            className="w-full pl-12 pr-6 py-3 bg-muted/30 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white focus:border-primary/30 transition-all duration-300 text-sm font-medium placeholder:text-muted-foreground/60"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-1 bg-muted/50 rounded-lg text-[10px] font-bold text-muted-foreground opacity-0 group-focus-within:opacity-100 transition-opacity">
            <span className="px-1 font-sans">⌘</span>
            <span className="font-sans">K</span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 md:gap-6">
        {/* Search Toggle for mobile only if hidden above */}
        <button className="sm:hidden p-2.5 hover:bg-slate-100 rounded-xl text-slate-600">
          <Search className="w-5 h-5" />
        </button>
        {/* Vertical Divider */}
        <div className="h-8 w-px bg-slate-200"></div>

        {/* Admin Profile Refined */}
        <div className="flex items-center gap-4 group cursor-pointer pl-2">
          <div className="text-right hidden lg:block">
            <p className="text-sm font-bold text-foreground leading-none mb-1 group-hover:text-primary transition-colors">
              {user?.name || "Admin User"}
            </p>
            <p className="text-[10px] font-bold text-muted-foreground/70 uppercase tracking-wider">
              Super Admin
            </p>
          </div>
          <div className="relative">
            <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-extrabold uppercase">
              {(user?.name || 'A').charAt(0)}
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
