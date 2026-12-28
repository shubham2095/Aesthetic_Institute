import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Mail,
  Search,
  Trash2,
  Eye,
  MessageSquare,
  Phone,
  GraduationCap,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Card } from "@/components/admin/ui/card";
import { Modal, ModalFooter } from "@/components/admin/ui/Modal";
import { toast } from "sonner";
import { api } from "@/services/adminApi";
import { Pagination } from "@/components/admin/ui/pagination";
import { format } from "date-fns";

export function InquiryPage() {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  // Pagination Intelligence
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [searchQuery, setSearchQuery] = useState("");

  const fetchInquiries = async () => {
    try {
      setIsLoading(true);
      const res = await api.inquiries.list();
      const data = res.data || res;
      setInquiries(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch inquiries");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  // Reset to first page when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handleDelete = async (id) => {
    if (
      confirm(
        "Are you sure you want to delete this inquiry? This action cannot be undone.",
      )
    ) {
      try {
        await api.inquiries.delete(id);
        setInquiries(inquiries.filter((q) => q._id !== id));
        toast.success("Inquiry removed from system");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const filteredInquiries = inquiries.filter(
    (q) =>
      q.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.phone.includes(searchQuery),
  );

  const totalPages = Math.ceil(filteredInquiries.length / itemsPerPage);
  const paginatedInquiries = filteredInquiries.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="space-y-10 pb-10">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                {inquiries.length} Intelligence Signals
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Admissions <span className="text-primary">Intelligence</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Monitor and manage incoming candidate inquiries with
            enterprise-grade precision.
          </p>
        </div>

        <div className="relative group w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Search candidates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 bg-white border-slate-100 shadow-sm focus:border-primary/30 transition-all rounded-2xl h-12"
          />
        </div>
      </div>

      {/* Inquiry Assets Table */}
      <Card className="border-none overflow-hidden p-0 shadow-2xl shadow-slate-200/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Candidate Identity
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Interest Vector
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Signal Date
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
                          <Mail className="w-6 h-6 text-primary/30" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                        Aggregating Global Signals...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : paginatedInquiries.length > 0 ? (
                paginatedInquiries.map((inquiry) => (
                  <tr
                    key={inquiry._id}
                    className="hover:bg-primary/[0.02] transition-colors group cursor-default"
                  >
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary font-bold shadow-sm transition-all group-hover:bg-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10">
                          {inquiry.fullName.charAt(0).toUpperCase()}
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-black text-slate-800 tracking-tight">
                            {inquiry.fullName}
                          </p>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Mail className="w-3 h-3 text-slate-300" />
                              <span className="text-[10px] font-bold text-slate-400">
                                {inquiry.email}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3 text-slate-300" />
                              <span className="text-[10px] font-bold text-slate-400">
                                {inquiry.phone}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      {inquiry.courseInterest ? (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/[0.03] border border-primary/10 text-primary">
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-black uppercase tracking-wider">
                            {inquiry.courseInterest.title}
                          </span>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 text-slate-400">
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span className="text-[10px] font-black uppercase tracking-wider">
                            General Inquiry
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-2 text-slate-400 italic">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold">
                          {format(
                            new Date(inquiry.createdAt),
                            "MMM dd, yyyy • HH:mm",
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => setSelectedInquiry(inquiry)}
                          className="w-10 h-10 flex items-center justify-center bg-white shadow-xl shadow-primary/10 hover:bg-primary hover:text-white text-primary rounded-xl transition-all duration-300 border border-primary/10"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(inquiry._id)}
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
                        <MessageSquare className="w-10 h-10 text-slate-200" />
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-800">
                        Static Silence
                      </h4>
                      <p className="text-sm font-medium text-slate-400 max-w-xs mx-auto italic">
                        No candidate signals detected yet. Inquiries will
                        populate here as users contact you from the platform.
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
          totalItems={filteredInquiries.length}
          itemsPerPage={itemsPerPage}
        />
      </Card>

      {/* Inquiry Detail Modal */}
      <Modal
        isOpen={!!selectedInquiry}
        onClose={() => setSelectedInquiry(null)}
        title="Signal Analytics Detail"
        size="lg"
        footer={
          <ModalFooter className="bg-slate-50/50 px-8 py-6 flex items-center justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setSelectedInquiry(null)}
              className="rounded-2xl border-slate-100"
            >
              Acknowledge & Close
            </Button>
            <Button
              onClick={() => {
                handleDelete(selectedInquiry?._id || "");
                setSelectedInquiry(null);
              }}
              variant="destructive"
              className="rounded-2xl"
            >
              Erase Record
            </Button>
          </ModalFooter>
        }
      >
        {selectedInquiry && (
          <div className="p-8 space-y-10">
            {/* Header Identity */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-3xl bg-primary text-white flex items-center justify-center text-2xl font-black shadow-2xl shadow-primary/20">
                  {selectedInquiry.fullName.charAt(0).toUpperCase()}
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                    {selectedInquiry.fullName}
                  </h3>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                      <Mail className="w-3.5 h-3.5" />
                      {selectedInquiry.email}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                      <Phone className="w-3.5 h-3.5" />
                      {selectedInquiry.phone}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                  Signal Received
                </p>
                <p className="text-xs font-bold text-slate-500">
                  {format(new Date(selectedInquiry.createdAt), "MMMM dd, yyyy")}
                </p>
              </div>
            </div>

            {/* Course Interest Link */}
            <div
              onClick={() => {
                if (selectedInquiry.courseInterest) {
                  navigate(
                    `/courses?search=${encodeURIComponent(selectedInquiry.courseInterest.title)}`,
                  );
                } else {
                  navigate("/courses");
                }
              }}
              className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between group cursor-pointer hover:bg-primary/[0.02] hover:border-primary/20 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-primary shadow-sm">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                    Target Curriculum
                  </p>
                  <p className="text-sm font-black text-slate-800 tracking-tight">
                    {selectedInquiry.courseInterest?.title ||
                      "Professional Consultation"}
                  </p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-300 group-hover:text-primary group-hover:bg-primary/5 transition-all outline outline-slate-100 outline-offset-4">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* The Message */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-primary" />
                Inquiry Narrative
              </h4>
              <div className="relative p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm">
                <div className="absolute top-6 left-6 text-6xl text-slate-50 font-serif leading-none select-none">
                  "
                </div>
                <p className="relative text-lg text-slate-700 leading-relaxed font-medium italic">
                  {selectedInquiry.message}
                </p>
                <div className="absolute bottom-4 right-8 text-6xl text-slate-50 font-serif rotate-180 leading-none select-none">
                  "
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
