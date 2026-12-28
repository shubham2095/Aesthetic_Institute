import {
  BookOpen,
  TrendingUp,
  Clock,
  Award,
  CreditCard,
  MessageSquare,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { api } from "../services/api";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const monthlyData = [
  { month: "Jan", courses: 12, registrations: 145 },
  { month: "Feb", courses: 19, registrations: 198 },
  { month: "Mar", courses: 15, registrations: 267 },
  { month: "Apr", courses: 22, registrations: 324 },
  { month: "May", courses: 18, registrations: 298 },
  { month: "Jun", courses: 25, registrations: 389 },
];

export function DashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        try {
          const statsResponse = await api.admin.stats();
          setStats(statsResponse?.data || statsResponse);
        } catch (err) {
          console.error("Failed to fetch stats", err);
        }

        try {
          const inquiriesResponse = await api.inquiries.list();
          // The inquiries API returns { success: true, data: [...] }
          setRegistrations(
            Array.isArray(inquiriesResponse)
              ? inquiriesResponse
              : inquiriesResponse?.data || [],
          );
        } catch (err) {
          console.error("Failed to fetch inquiries", err);
          setRegistrations([]);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
        toast.error("Could not load dashboard data");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const dynamicStatsData = [
    {
      title: "Total Courses",
      value:
        stats?.totalCourses !== undefined ? stats.totalCourses.toString() : "0",
      change: stats?.coursesGrowth || "0%",
      icon: BookOpen,
      gradient: "from-[#4F46E5] to-[#7C3AED]",
    },
    {
      title: "Success Payments",
      value: stats?.totalPayments?.toLocaleString() || "0",
      change: stats?.revenueGrowth || "0%",
      icon: CreditCard,
      gradient: "from-[#06B6D4] to-[#3B82F6]",
    },
    {
      title: "Total Inquiries",
      value:
        stats?.totalInquiries !== undefined
          ? stats.totalInquiries.toString()
          : "0",
      change: stats?.inquiriesGrowth || "0%",
      icon: MessageSquare,
      gradient: "from-[#10B981] to-[#059669]",
    },
    {
      title: "Total Revenue",
      value: stats?.estimatedRevenue || "₹0k",
      change: stats?.revenueGrowth || "0%",
      icon: Award,
      gradient: "from-[#F59E0B] to-[#D97706]",
    },
  ];

  const chartData = stats?.monthlyData || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-10">
      {/* Premium Header Container */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2">
        <div className="space-y-1">
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-none">
            Dashboard <span className="text-primary">Overview</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Welcome back, System Administrator. Here is your medical ecosystem
            at a glance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-5 py-3 bg-white rounded-2xl border border-slate-100 premium-shadow flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)] animate-pulse"></div>
            <span className="text-xs font-bold text-slate-700 uppercase tracking-widest leading-none">
              Live Updates Active
            </span>
          </div>
        </div>
      </div>

      {/* Premium Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {dynamicStatsData.map((stat, index) => (
          <Card
            key={index}
            className="relative group overflow-hidden border-none p-0"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500`}
            ></div>
            <CardContent className="p-8 relative z-10 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-8">
                <div
                  className={`w-14 h-14 aspect-square flex-shrink-0 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg shadow-primary/20 transform transition-transform group-hover:scale-110 duration-500`}
                >
                  <stat.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full">
                  <TrendingUp className="w-3.5 h-3.5 font-bold" />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">
                    {stat.change}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-2">
                  {stat.title}
                </p>
                <h3 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter leading-none group-hover:text-primary transition-colors duration-300">
                  {stat.value}
                </h3>
              </div>

              <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-slate-100 to-transparent"></div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-8">
        <Card className="border-none p-8">
          <CardHeader className="p-0 mb-8 border-b border-slate-50 pb-6">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-extrabold tracking-tight text-slate-800">
                Operational Intelligence
              </CardTitle>
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-lg border border-slate-100">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Course vs Payment Volume
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#F1F5F9"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  stroke="#94A3B8"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis
                  stroke="#94A3B8"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fontWeight: 600 }}
                />
                <Tooltip
                  cursor={{ fill: "oklch(0.98 0.01 250)" }}
                  contentStyle={{
                    borderRadius: "20px",
                    border: "1px solid #F1F5F9",
                    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.05)",
                    padding: "12px 16px",
                  }}
                />
                <Bar
                  name="Courses"
                  dataKey="courses"
                  fill="oklch(0.75 0.15 195)"
                  radius={[8, 8, 0, 0]}
                  barSize={32}
                />
                <Bar
                  name="Payments"
                  dataKey="payments"
                  fill="oklch(0.65 0.2 250)"
                  radius={[8, 8, 0, 0]}
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none overflow-hidden p-0">
        <CardHeader className="px-10 py-8 flex flex-row items-center justify-between border-b border-slate-50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-xl font-extrabold tracking-tight text-slate-800">
                Recent Inquiries
              </CardTitle>
              <p className="text-xs font-medium text-slate-400">
                Latest students and professionals who contacted us
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-xl font-bold"
            onClick={() => navigate("/inquiries")}
          >
            View All Inquiries
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Sender Identity
                  </th>
                  <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Contact Nexus
                  </th>
                  <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Course Interest
                  </th>
                  <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Received On
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {registrations.length > 0 ? (
                  registrations.slice(0, 5).map((reg, index) => (
                    <tr
                      key={reg._id || index}
                      className="hover:bg-primary/[0.02] transition-colors group cursor-default"
                    >
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white shadow-md shadow-slate-200/50 flex items-center justify-center text-primary font-black text-xs border border-slate-100 group-hover:scale-110 transition-transform duration-300">
                            {(reg.fullName || "U").charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors">
                              {reg.fullName || "Unknown"}
                            </p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              {reg.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center">
                            <Clock className="w-3 h-3 text-slate-400" />
                          </div>
                          <span className="text-sm font-semibold text-slate-600">
                            {reg.phone || "Protected"}
                          </span>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold bg-primary/5 text-primary border border-primary/5">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                          {reg.courseInterest?.title || "General Faculty"}
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <p className="text-sm font-bold text-slate-500">
                          {reg.createdAt
                            ? new Date(reg.createdAt).toLocaleDateString(
                                undefined,
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                },
                              )
                            : "Awaiting sync"}
                        </p>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-10 py-20 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="p-4 bg-slate-50 rounded-full">
                          <MessageSquare className="w-8 h-8 text-slate-200" />
                        </div>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                          No Recent Inquiries Found
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
