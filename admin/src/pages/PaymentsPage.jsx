import { useState, useEffect } from "react";
import {
  Search,
  Eye,
  Loader2,
  CreditCard,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Trash2,
  Building2,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card } from "../components/ui/card";
import { Modal, ModalFooter } from "../components/ui/Modal";
import { toast } from "sonner";
import { api } from "../services/api";
import { Pagination } from "../components/ui/pagination";
import { format } from "date-fns";

export function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Filtering & Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const itemsPerPage = 10;

  const fetchPayments = async () => {
    try {
      setIsLoading(true);
      const res = await api.payments.list({
        page: currentPage,
        limit: itemsPerPage,
        status: statusFilter,
        search: searchQuery,
      });

      setPayments(res.data || []);
      setTotalPages(res.pages || 1);
      setTotalItems(res.total || 0);
    } catch (error) {
      toast.error(error.message || "Failed to fetch payments");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [currentPage, statusFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchPayments();
  };

  const handleUpdateStatus = async (id, status) => {
    if (!window.confirm(`Mark this payment as ${status}?`)) return;

    try {
      setIsUpdating(true);
      await api.payments.updateStatus(id, status);
      toast.success(`Payment updated to ${status}`);
      fetchPayments(); // Refresh list
    } catch (error) {
      toast.error(error.message || "Failed to update payment status");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this payment record? This action cannot be undone.",
      )
    )
      return;

    try {
      await api.payments.delete(id);
      toast.success("Payment record deleted");
      fetchPayments();
    } catch (error) {
      toast.error(error.message || "Failed to delete payment");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Success":
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full">
            <CheckCircle2 className="w-3 h-3" />
            <span className="text-[10px] font-black uppercase tracking-wider">
              Success
            </span>
          </div>
        );
      case "Failed":
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-600 border border-rose-100 rounded-full">
            <XCircle className="w-3 h-3" />
            <span className="text-[10px] font-black uppercase tracking-wider">
              Failed
            </span>
          </div>
        );
      case "Cancelled":
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-500 border border-slate-200 rounded-full">
            <XCircle className="w-3 h-3" />
            <span className="text-[10px] font-black uppercase tracking-wider">
              Cancelled
            </span>
          </div>
        );
      case "Pending_Cash":
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 border border-blue-100 rounded-full">
            <Clock className="w-3 h-3" />
            <span className="text-[10px] font-black uppercase tracking-wider">
              Pending Cash
            </span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-600 border border-amber-100 rounded-full">
            <Clock className="w-3 h-3" />
            <span className="text-[10px] font-black uppercase tracking-wider">
              Initiated
            </span>
          </div>
        );
    }
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                {totalItems} Transaction Records
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Payment <span className="text-primary">Transactions</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Monitor and review all ICICI payment gateway activity.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-4 w-full md:w-auto"
        >
          <div className="relative group w-full sm:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input
              placeholder="Search Txn No..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 bg-white border-slate-100 shadow-sm focus:border-primary/30 transition-all rounded-2xl h-12"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="h-12 px-4 rounded-2xl border border-slate-100 bg-white text-sm font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          >
            <option value="All">All Status</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Initiated">Initiated</option>
          </select>
          <Button
            type="submit"
            className="h-12 px-6 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold transition-all shadow-lg shadow-primary/20"
          >
            Search
          </Button>
        </form>
      </div>

      {/* Table Card */}
      <Card className="border-none overflow-hidden p-0 shadow-2xl shadow-slate-200/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Transaction / Customer
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Method
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Amount
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Status
                </th>
                <th className="px-10 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-10 py-24 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Loader2 className="w-6 h-6 text-primary/30" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                        Accessing Ledger...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : payments.length > 0 ? (
                payments.map((payment) => (
                  <tr
                    key={payment._id}
                    className="hover:bg-primary/[0.02] transition-colors group cursor-default"
                  >
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary font-bold shadow-sm transition-all group-hover:bg-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/10">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-sm font-black text-slate-800 tracking-tight">
                            {payment.merchantTxnNo}
                          </p>
                          <div className="flex flex-col">
                            <span className="text-[11px] font-black text-primary uppercase tracking-tight">
                              {payment.customerDetails?.name ||
                                payment.userId ||
                                "Guest"}
                            </span>
                            {payment.customerDetails?.phone && (
                              <span className="text-[10px] font-medium text-slate-400">
                                {payment.customerDetails.phone}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${
                          payment.paymentMethod === "COD"
                            ? "bg-orange-50 text-orange-600 border-orange-100"
                            : "bg-blue-50 text-blue-600 border-blue-100"
                        }`}
                      >
                        {payment.paymentMethod === "COD"
                          ? "Cash on Delivery"
                          : "Online (ICICI)"}
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <p className="text-sm font-black text-slate-900 tracking-tight">
                        ₹{payment.amount.toLocaleString()}
                      </p>
                    </td>
                    <td className="px-10 py-6">
                      {getStatusBadge(payment.status)}
                    </td>
                    <td className="px-10 py-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {payment.status === "Pending_Cash" &&
                          payment.paymentMethod === "COD" && (
                            <button
                              onClick={() =>
                                handleUpdateStatus(payment._id, "Success")
                              }
                              disabled={isUpdating}
                              className="h-10 px-4 inline-flex items-center justify-center bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl hover:bg-emerald-600 hover:text-white transition-all font-bold text-[10px] uppercase tracking-wider"
                            >
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              Verify Cash
                            </button>
                          )}
                        <button
                          onClick={() => setSelectedPayment(payment)}
                          className="w-10 h-10 inline-flex items-center justify-center bg-white shadow-xl shadow-primary/10 hover:bg-primary hover:text-white text-primary rounded-xl transition-all duration-300 border border-primary/10"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(payment._id)}
                          className="w-10 h-10 inline-flex items-center justify-center bg-white shadow-xl shadow-red-500/10 hover:bg-red-500 hover:text-white text-red-500 rounded-xl transition-all duration-300 border border-red-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-10 py-32 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-2">
                        <CreditCard className="w-10 h-10 text-slate-200" />
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-800">
                        No Transactions Found
                      </h4>
                      <p className="text-sm font-medium text-slate-400 max-w-xs mx-auto italic">
                        All initiated and completed payments will be documented
                        here.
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
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
        />
      </Card>

      {/* Detail Modal */}
      <Modal
        isOpen={!!selectedPayment}
        onClose={() => setSelectedPayment(null)}
        title="Transaction Details"
        size="lg"
        footer={
          <ModalFooter className="bg-slate-50/50 px-8 py-6 flex items-center justify-end">
            <Button
              variant="outline"
              onClick={() => setSelectedPayment(null)}
              className="rounded-2xl border-slate-100 font-bold"
            >
              Dismiss Details
            </Button>
          </ModalFooter>
        }
      >
        {selectedPayment && (
          <div className="p-8 space-y-10">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-3xl bg-primary text-white flex items-center justify-center text-2xl font-black shadow-2xl shadow-primary/20">
                  ₹
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                    ₹{selectedPayment.amount.toLocaleString()}
                  </h3>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(selectedPayment.status)}
                    <span className="text-[10px] font-bold text-slate-400">
                      {selectedPayment.merchantTxnNo}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                  Transaction Date
                </p>
                <p className="text-xs font-bold text-slate-500">
                  {format(
                    new Date(selectedPayment.createdAt),
                    "MMMM dd, yyyy • HH:mm:ss",
                  )}
                </p>
              </div>
            </div>

            {/* Customer Intelligence Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                  Contact Identity
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-primary" />
                    <span className="text-sm font-bold text-slate-700">
                      {selectedPayment.customerDetails?.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-slate-500">
                      {selectedPayment.customerDetails?.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-slate-500">
                      {selectedPayment.customerDetails?.phone}
                    </span>
                  </div>
                  {selectedPayment.customerDetails?.companyName && (
                    <div className="flex items-center gap-3">
                      <Building2 className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-slate-500">
                        {selectedPayment.customerDetails?.companyName}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                  Billing Nexus
                </p>
                <div className="space-y-2">
                  <div className="flex gap-3">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                    <div className="text-sm text-slate-600 font-medium leading-relaxed">
                      {selectedPayment.customerDetails?.addressLine1 || "N/A"}
                      <br />
                      {selectedPayment.customerDetails?.addressLine2 && (
                        <>
                          {selectedPayment.customerDetails.addressLine2}
                          <br />
                        </>
                      )}
                      {selectedPayment.customerDetails?.city},{" "}
                      {selectedPayment.customerDetails?.state}
                      <br />
                      {selectedPayment.customerDetails?.country} -{" "}
                      {selectedPayment.customerDetails?.pinCode}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {selectedPayment.customerDetails?.orderNotes && (
              <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100">
                <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-2">
                  Customer Order Intelligence
                </p>
                <p className="text-sm font-bold text-slate-800 italic">
                  "{selectedPayment.customerDetails.orderNotes}"
                </p>
              </div>
            )}

            {/* Gateway Summary Section */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">
                Payment Gateway Intelligence
              </h4>

              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                {selectedPayment.paymentMethod === "COD" ? (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-amber-500/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-amber-700 font-bold text-sm">
                        Manual Cash Collection
                      </p>
                      <p className="text-slate-500 text-[10px] font-medium leading-relaxed">
                        Cash on Delivery order. Please collect physical cash.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-8 pb-6 border-b border-slate-200/60">
                      <div className="space-y-1">
                        <span className="block text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          Gateway Status
                        </span>
                        <div className="flex items-center gap-2">
                          {selectedPayment.status === "Success" ? (
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <Clock className="w-3 h-3 text-amber-600" />
                          )}
                          <span
                            className={`text-xs font-bold ${selectedPayment.status === "Success" ? "text-emerald-700" : "text-slate-700"}`}
                          >
                            {selectedPayment.gatewayResponse?.message ||
                              (selectedPayment.status === "Initiated"
                                ? "Awaiting confirmation"
                                : "Processed")}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1 text-right">
                        <span className="block text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          Bank Reference
                        </span>
                        <span className="text-xs font-mono font-bold text-primary">
                          {selectedPayment.gatewayResponse?.paymentId ||
                            "Awaiting ID..."}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 pb-6 border-b border-slate-200/60">
                      <div className="space-y-1">
                        <span className="block text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          Payment Mode
                        </span>
                        <span className="text-xs font-bold text-slate-700 uppercase">
                          {selectedPayment.gatewayResponse?.paymentMode ||
                            "ONLINE_DIGITAL"}
                        </span>
                      </div>
                      <div className="space-y-1 text-right">
                        <span className="block text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          Gateway Date
                        </span>
                        <span className="text-xs font-bold text-slate-600">
                          {selectedPayment.txnDate || "N/A"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <span className="block text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          Merchant Identity
                        </span>
                        <span className="text-xs font-bold text-slate-600 uppercase">
                          {selectedPayment.gatewayResponse?.merchantId ||
                            "ICICI_MAIN_HQ"}
                        </span>
                      </div>
                      <div className="space-y-1 text-right">
                        <span className="block text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          Internal Transaction No.
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-600">
                          {selectedPayment.merchantTxnNo}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {selectedPayment.verificationNote && (
              <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                    Verification Audit Note
                  </p>
                </div>
                <p className="text-sm font-bold text-slate-800 italic">
                  "{selectedPayment.verificationNote}"
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
