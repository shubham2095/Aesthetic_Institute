import { useState, useEffect } from "react";
import {
  Search,
  Trash2,
  Eye,
  Loader2,
  Mail,
  Phone,
  Briefcase,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Card } from "@/components/admin/ui/card";
import { Modal, ModalFooter } from "@/components/admin/ui/Modal";
import { toast } from "sonner";
import { api } from "@/services/adminApi";
import { Pagination } from "@/components/admin/ui/pagination";
import { format } from "date-fns";

export function FacconInquiryPage() {
  const [inquiries, setInquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [searchQuery, setSearchQuery] = useState("");

  const fetchInquiries = async () => {
    try {
      setIsLoading(true);
      const res = await api.facconInquiries.list();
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

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this inquiry?")) {
      try {
        await api.facconInquiries.delete(id);
        setInquiries(inquiries.filter((q) => q._id !== id));
        toast.success("Inquiry deleted successfully");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.facconInquiries.updateStatus(id, status);
      setInquiries(
        inquiries.map((q) => (q._id === id ? { ...q, status: status } : q)),
      );
      if (selectedInquiry?._id === id) {
        setSelectedInquiry({ ...selectedInquiry, status: status });
      }
      toast.success(`Status updated to ${status}`);
    } catch (error) {
      toast.error(error.message || "Status update failed");
    }
  };

  const filteredInquiries = inquiries.filter(
    (q) =>
      q.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.phone.includes(searchQuery) ||
      q.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredInquiries.length / itemsPerPage);
  const paginatedInquiries = filteredInquiries.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "resolved":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "contacted":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
    }
  };

  return (
    <div className="space-y-10 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                {inquiries.length} Registration Requests
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Faccon 2026 <span className="text-primary">Registrations</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Manage international faculty and attendee registration inquiries for
            Faccon 2026.
          </p>
        </div>

        <div className="relative group w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Search registrations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 bg-white border-slate-100 shadow-sm focus:border-primary/30 transition-all rounded-2xl h-12"
          />
        </div>
      </div>

      <Card className="border-none overflow-hidden p-0 shadow-2xl shadow-slate-200/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Identity
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Professional Context
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Status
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
                    <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto mb-4" />
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                      Loading Registration Data...
                    </p>
                  </td>
                </tr>
              ) : paginatedInquiries.length > 0 ? (
                paginatedInquiries.map((inquiry) => (
                  <tr
                    key={inquiry._id}
                    className="hover:bg-primary/[0.02] transition-colors group"
                  >
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary font-bold shadow-sm group-hover:scale-110 transition-transform">
                          {inquiry.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-black text-slate-800 tracking-tight">
                            {inquiry.name}
                          </p>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-bold text-slate-400">
                              {inquiry.email}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400">
                              {inquiry.phone}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-2 px-2 py-1 rounded-lg bg-slate-50 border border-slate-100 text-slate-600">
                          <Briefcase className="w-3 h-3" />
                          <span className="text-[10px] font-bold uppercase">
                            {inquiry.title}
                          </span>
                        </div>
                        <div className="block">
                          <span className="text-[10px] font-black text-primary uppercase tracking-wider">
                            {inquiry.category}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <span
                        className={`px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${getStatusColor(inquiry.status)}`}
                      >
                        {inquiry.status}
                      </span>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => setSelectedInquiry(inquiry)}
                          className="p-2 hover:text-primary transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(inquiry._id)}
                          className="p-2 hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-10 py-32 text-center text-slate-400"
                  >
                    No registrations found.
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

      <Modal
        isOpen={!!selectedInquiry}
        onClose={() => setSelectedInquiry(null)}
        title="Registration Intelligence Detail"
        size="lg"
        footer={
          <ModalFooter className="bg-slate-50/50 px-8 py-6 flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => setSelectedInquiry(null)}>
              Close
            </Button>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  handleUpdateStatus(selectedInquiry?._id || "", "contacted")
                }
                className="text-blue-500 border-blue-100 hover:bg-blue-50"
              >
                Mark Contacted
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  handleUpdateStatus(selectedInquiry?._id || "", "resolved")
                }
                className="text-green-500 border-green-100 hover:bg-green-50"
              >
                Mark Resolved
              </Button>
            </div>
          </ModalFooter>
        }
      >
        {selectedInquiry && (
          <div className="p-8 space-y-8">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-3xl bg-primary text-white flex items-center justify-center text-2xl font-black shadow-xl">
                  {selectedInquiry.name.charAt(0).toUpperCase()}
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                    {selectedInquiry.name}
                  </h3>
                  <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" />
                      {selectedInquiry.email}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" />
                      {selectedInquiry.phone}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                  Received
                </p>
                <p className="text-xs font-bold text-slate-500">
                  {format(new Date(selectedInquiry.createdAt), "PPP")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                  Professional Title
                </p>
                <p className="text-lg font-black text-slate-800">
                  {selectedInquiry.title}
                </p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                  Category
                </p>
                <p className="text-lg font-black text-primary">
                  {selectedInquiry.category}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Processing History
              </h4>
              <div className="p-6 bg-white border border-slate-100 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border ${getStatusColor(selectedInquiry.status)}`}
                  >
                    {selectedInquiry.status === "resolved" ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <AlertCircle className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-black text-slate-800 uppercase tracking-tight">
                      Current Status: {selectedInquiry.status}
                    </p>
                    <p className="text-xs font-bold text-slate-400">
                      Last updated at{" "}
                      {format(new Date(selectedInquiry.createdAt), "HH:mm")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
