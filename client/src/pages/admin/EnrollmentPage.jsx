import { useState, useEffect } from "react";
import {
  Search,
  Trash2,
  Eye,
  Loader2,
  Phone,
  GraduationCap,
  MapPin,
  Home,
  Mail,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Card } from "@/components/admin/ui/card";
import { Modal, ModalFooter } from "@/components/admin/ui/Modal";
import { toast } from "sonner";
import { api } from "@/services/adminApi";
import { Pagination } from "@/components/admin/ui/pagination";
import { format } from "date-fns";

export function EnrollmentPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [searchQuery, setSearchQuery] = useState("");

  const fetchEnrollments = async () => {
    try {
      setIsLoading(true);
      const res = await api.enrollments.list();
      const data = res.data || res;
      setEnrollments(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch enrollments");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const handleDelete = async (id) => {
    if (
      confirm(
        "Are you sure you want to delete this enrollment? This action cannot be undone.",
      )
    ) {
      try {
        await api.enrollments.delete(id);
        setEnrollments(enrollments.filter((e) => e._id !== id));
        toast.success("Enrollment removed successfully");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const filteredEnrollments = enrollments.filter(
    (e) =>
      e.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.phone.includes(searchQuery) ||
      e.city.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredEnrollments.length / itemsPerPage);
  const paginatedEnrollments = filteredEnrollments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="space-y-10 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                {enrollments.length} Enrollment Records
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Student <span className="text-primary">Enrollments</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Manage and review all student enrollment applications.
          </p>
        </div>

        <div className="relative group w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Search students..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 bg-white border-slate-100 shadow-sm focus:border-primary/30 transition-all rounded-2xl h-12"
          />
        </div>
      </div>

      {/* Table */}
      <Card className="border-none overflow-hidden p-0 shadow-2xl shadow-slate-200/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Student Identity
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Location & Qual.
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Enrollment Date
                </th>
                <th className="px-10 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Operations
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-10 py-24 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Loader2 className="w-6 h-6 text-primary/30" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                        Fetching Enrollment Data...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : paginatedEnrollments.length > 0 ? (
                paginatedEnrollments.map((enrollment) => (
                  <tr
                    key={enrollment._id}
                    className="hover:bg-primary/[0.02] transition-colors group cursor-default"
                  >
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary font-bold shadow-sm transition-all group-hover:bg-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10">
                          {enrollment.fullName.charAt(0).toUpperCase()}
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-black text-slate-800 tracking-tight">
                            {enrollment.fullName}
                          </p>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Mail className="w-3 h-3 text-slate-300" />
                              <span className="text-[10px] font-bold text-slate-400">
                                {enrollment.email}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3 text-slate-300" />
                              <span className="text-[10px] font-bold text-slate-400">
                                {enrollment.phone}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-primary/60" />
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">
                            {enrollment.city}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                            {enrollment.qualification}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-2 text-slate-400 italic">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold">
                          {format(
                            new Date(enrollment.createdAt),
                            "MMM dd, yyyy • HH:mm",
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => setSelectedEnrollment(enrollment)}
                          className="w-10 h-10 flex items-center justify-center bg-white shadow-xl shadow-primary/10 hover:bg-primary hover:text-white text-primary rounded-xl transition-all duration-300 border border-primary/10"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(enrollment._id)}
                          className="w-10 h-10 flex items-center justify-center bg-white shadow-xl shadow-destructive/10 hover:bg-destructive hover:text-white text-destructive rounded-xl transition-all duration-300 border border-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-10 py-32 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-2">
                        <GraduationCap className="w-10 h-10 text-slate-200" />
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-800">
                        No Enrollments Found
                      </h4>
                      <p className="text-sm font-medium text-slate-400 max-w-xs mx-auto italic">
                        Student enrollment applications will appear here once
                        submitted from the website.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          totalItems={filteredEnrollments.length}
          itemsPerPage={itemsPerPage}
        />
      </Card>

      {/* Detail Modal */}
      <Modal
        isOpen={!!selectedEnrollment}
        onClose={() => setSelectedEnrollment(null)}
        title="Enrollment Dossier"
        size="lg"
        footer={
          <ModalFooter className="bg-slate-50/50 px-8 py-6 flex items-center justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setSelectedEnrollment(null)}
              className="rounded-2xl border-slate-100"
            >
              Close Dossier
            </Button>
            <Button
              onClick={() => {
                handleDelete(selectedEnrollment?._id || "");
                setSelectedEnrollment(null);
              }}
              variant="destructive"
              className="rounded-2xl"
            >
              Erase Record
            </Button>
          </ModalFooter>
        }
      >
        {selectedEnrollment && (
          <div className="p-8 space-y-10">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-3xl bg-primary text-white flex items-center justify-center text-2xl font-black shadow-2xl shadow-primary/20">
                  {selectedEnrollment.fullName.charAt(0).toUpperCase()}
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                    {selectedEnrollment.fullName}
                  </h3>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                      <Mail className="w-3.5 h-3.5" />
                      {selectedEnrollment.email}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                      <Phone className="w-3.5 h-3.5" />
                      {selectedEnrollment.phone}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                  Submission Date
                </p>
                <p className="text-xs font-bold text-slate-500">
                  {format(
                    new Date(selectedEnrollment.createdAt),
                    "MMMM dd, yyyy",
                  )}
                </p>
              </div>
            </div>

            {/* Grid Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="flex items-center gap-3 mb-2">
                  <GraduationCap className="w-4 h-4 text-primary" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Academic Qualification
                  </p>
                </div>
                <p className="text-sm font-black text-slate-800 tracking-tight">
                  {selectedEnrollment.qualification}
                </p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    City / Location
                  </p>
                </div>
                <p className="text-sm font-black text-slate-800 tracking-tight">
                  {selectedEnrollment.city}
                </p>
              </div>
            </div>

            {/* Full Address */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-2">
                <Home className="w-4 h-4 text-primary" />
                Physical Address Detail
              </h4>
              <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
                <p className="text-slate-700 leading-relaxed font-medium">
                  {selectedEnrollment.address}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
