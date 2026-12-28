import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Upload,
  Loader2,
  Award,
  Calendar,
  FileText,
  CheckCircle2,
  ShieldCheck,
  Eye,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Modal, ModalFooter } from "@/components/admin/ui/Modal";
import { toast } from "sonner";
import { api } from "@/services/adminApi";
import { Pagination } from "@/components/admin/ui/pagination";

export function CertificatesPage() {
  const [certificates, setCertificates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState(null);
  const [previewImageUrl, setPreviewImageUrl] = useState(null);
  const [activeTab, setActiveTab] = useState("management");

  // User Verification Test Form State
  const [verifyName, setVerifyName] = useState("");
  const [verifyDate, setVerifyDate] = useState("");
  const [verifyNumber, setVerifyNumber] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [hasVerified, setHasVerified] = useState(false);

  // Pagination Intelligence
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchCertificates = async () => {
    try {
      setIsLoading(true);
      const res = await api.certificates.list();
      const data = res.data || res;
      const formattedData = Array.isArray(data)
        ? data.map((c) => ({
            ...c,
            id: c._id || c.id,
          }))
        : [];
      setCertificates(formattedData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch certificates");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const filteredCertificates = certificates.filter((c) => {
    const term = searchTerm.toLowerCase();
    const matchesName = c.name?.toLowerCase().includes(term);
    const matchesNumber = c.certificateNumber?.toLowerCase().includes(term);
    const matchesDate = c.date?.toLowerCase().includes(term);
    return matchesName || matchesNumber || matchesDate;
  });

  const totalPages = Math.ceil(filteredCertificates.length / itemsPerPage);
  const paginatedCertificates = filteredCertificates.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this certificate?")) {
      try {
        await api.certificates.delete(id);
        setCertificates(certificates.filter((c) => c.id !== id));
        toast.success("Certificate deleted successfully");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const handleEdit = (cert) => {
    setEditingCert(cert);
    setIsModalOpen(true);
  };

  const handleUserVerificationSearch = async (e) => {
    e.preventDefault();
    if (!verifyName && !verifyNumber) {
      toast.error("Please enter Name or Certificate Number to verify");
      return;
    }

    try {
      setIsVerifying(true);
      setHasVerified(true);
      setVerificationResult(null);
      const res = await api.certificates.verify({
        name: verifyName,
        date: verifyDate,
        certificateNumber: verifyNumber,
      });
      const certData = res.data;
      const foundCert = Array.isArray(certData) ? certData[0] : certData;
      setVerificationResult(foundCert);
      toast.success("Matching Certificate Found!");
    } catch (error) {
      setVerificationResult(null);
      toast.error(
        error.message ||
          "No certificate found matching the provided credentials.",
      );
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20 flex items-center gap-2">
              <Award className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                {certificates.length} Verified Certificates
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Certificate <span className="text-primary">Registry</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Issue, manage, and verify official practitioner and student
            credentials.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            onClick={() => {
              setEditingCert(null);
              setIsModalOpen(true);
            }}
            className="group hover:scale-105 w-full sm:w-auto shadow-xl shadow-primary/20"
          >
            <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
            Issue New Certificate
          </Button>
        </div>
      </div>

      {/* Mode Navigation Tabs */}
      <div className="flex gap-2 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/60 max-w-md">
        <button
          onClick={() => setActiveTab("management")}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
            activeTab === "management"
              ? "bg-white text-primary shadow-md shadow-slate-200 border border-slate-100"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <Award className="w-4 h-4" />
          Certificate Directory
        </button>
        <button
          onClick={() => setActiveTab("verifier")}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
            activeTab === "verifier"
              ? "bg-white text-primary shadow-md shadow-slate-200 border border-slate-100"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          User Verification API Test
        </button>
      </div>

      {activeTab === "management" ? (
        <>
          {/* Discovery Layer */}
          <Card className="border-none p-6 bg-white/60 backdrop-blur-xl shadow-sm">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search certificate by Practitioner Name, Certificate Number, or Issue Date..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all duration-300 font-medium text-sm"
              />
            </div>
          </Card>

          {/* Certificates Grid */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Award className="w-8 h-8 text-primary/30" />
                </div>
              </div>
              <p className="mt-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
                Retrieving Official Credentials...
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {paginatedCertificates.length > 0 ? (
                paginatedCertificates.map((cert) => (
                  <Card
                    key={cert.id}
                    className="border-none bg-white hover:bg-slate-50/50 transition-all duration-500 group overflow-hidden shadow-lg shadow-slate-100 hover:shadow-2xl hover:shadow-primary/5"
                  >
                    <CardContent className="p-0 relative">
                      {/* Actions Overlay */}
                      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30">
                        <button
                          onClick={() => setPreviewImageUrl(cert.image)}
                          title="View Full Certificate"
                          className="w-9 h-9 flex items-center justify-center bg-white shadow-xl hover:bg-slate-900 hover:text-white text-slate-700 rounded-xl transition-all border border-slate-100"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(cert)}
                          title="Edit Certificate"
                          className="w-9 h-9 flex items-center justify-center bg-white shadow-xl hover:bg-primary hover:text-white text-primary rounded-xl transition-all border border-primary/10"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(cert.id)}
                          title="Delete Certificate"
                          className="w-9 h-9 flex items-center justify-center bg-white shadow-xl hover:bg-destructive hover:text-white text-destructive rounded-xl transition-all border border-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Image Preview Thumbnail */}
                      <div
                        onClick={() => setPreviewImageUrl(cert.image)}
                        className="relative h-52 w-full bg-slate-900 overflow-hidden cursor-pointer group/img"
                      >
                        <img
                          src={api.getImageUrl(cert.image)}
                          alt={cert.name}
                          className="w-full h-full object-cover opacity-90 group-hover/img:scale-105 group-hover/img:opacity-100 transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider rounded-lg flex items-center gap-1 shadow-lg">
                            <CheckCircle2 className="w-3 h-3" /> Official
                            Credential
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <p className="text-[10px] font-extrabold text-white/70 uppercase tracking-widest">
                            Certificate Number
                          </p>
                          <p className="font-mono text-sm font-bold tracking-wider text-amber-300">
                            {cert.certificateNumber}
                          </p>
                        </div>
                      </div>

                      {/* Certificate Details */}
                      <div className="p-6 space-y-4">
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            Practitioner Name
                          </p>
                          <h3
                            className="text-lg font-extrabold text-slate-900 truncate"
                            title={cert.name}
                          >
                            {cert.name}
                          </h3>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span>
                              Issue Date:{" "}
                              <strong className="text-slate-800">
                                {cert.date}
                              </strong>
                            </span>
                          </div>
                          <button
                            onClick={() => setPreviewImageUrl(cert.image)}
                            className="text-[11px] font-bold text-primary hover:underline flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" /> View
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="col-span-full py-32 text-center bg-white/40 backdrop-blur-sm rounded-[2.5rem] border-2 border-dashed border-slate-200">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Award className="w-10 h-10 text-slate-300" />
                  </div>
                  <h4 className="text-xl font-extrabold text-slate-800 mb-2">
                    No Certificates Found
                  </h4>
                  <p className="text-slate-400 font-medium italic text-sm max-w-sm mx-auto">
                    There are no matching certificate records currently
                    registered.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setIsModalOpen(true)}
                    className="mt-8 rounded-2xl"
                  >
                    Issue First Certificate
                  </Button>
                </div>
              )}
            </div>
          )}

          {!isLoading && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={filteredTestimonialsLength(filteredCertificates)}
              itemsPerPage={itemsPerPage}
            />
          )}
        </>
      ) : (
        /* User Verification Portal Preview Section */
        <div className="max-w-3xl mx-auto space-y-8">
          <Card className="border-none bg-white p-8 shadow-2xl shadow-slate-200/50 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>

            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  User Certificate Verification Portal
                </h2>
                <p className="text-xs font-medium text-slate-500">
                  Test the exact public API used by users on the main website to
                  lookup and view their certificates.
                </p>
              </div>
            </div>

            <form onSubmit={handleUserVerificationSearch} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">
                    Full Name
                  </label>
                  <Input
                    placeholder="e.g. Dr. John Doe"
                    value={verifyName}
                    onChange={(e) => setVerifyName(e.target.value)}
                    className="h-12 rounded-xl bg-slate-50"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">
                    Certificate Number
                  </label>
                  <Input
                    placeholder="e.g. AII-2024-001"
                    value={verifyNumber}
                    onChange={(e) => setVerifyNumber(e.target.value)}
                    className="h-12 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">
                  Issue Date (Optional Filter)
                </label>
                <Input
                  type="date"
                  value={verifyDate}
                  onChange={(e) => setVerifyDate(e.target.value)}
                  className="h-12 rounded-xl bg-slate-50"
                />
              </div>

              <Button
                type="submit"
                disabled={isVerifying}
                className="w-full h-14 rounded-2xl font-extrabold text-base shadow-xl shadow-primary/20 group"
              >
                {isVerifying ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                    Verify Certificate Credentials
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Verification Result Output */}
          {hasVerified &&
            (verificationResult ? (
              <Card className="border-2 border-emerald-500/30 bg-emerald-50/30 p-8 rounded-3xl space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    <div>
                      <h3 className="text-lg font-extrabold text-emerald-950">
                        Official Certificate Verified
                      </h3>
                      <p className="text-xs text-emerald-700">
                        Authentic record found in Institute database.
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500 text-white font-mono text-xs font-bold rounded-lg">
                    {verificationResult.certificateNumber}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm bg-white p-4 rounded-2xl border border-emerald-100">
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase">
                      Practitioner Name
                    </span>
                    <p className="font-extrabold text-slate-900">
                      {verificationResult.name}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase">
                      Date of Issue
                    </span>
                    <p className="font-extrabold text-slate-900">
                      {verificationResult.date}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    Certificate Image
                  </span>
                  <div
                    onClick={() => setPreviewImageUrl(verificationResult.image)}
                    className="relative rounded-2xl overflow-hidden bg-slate-900 border-2 border-emerald-200 cursor-pointer group"
                  >
                    <img
                      src={api.getImageUrl(verificationResult.image)}
                      alt="Verified Certificate"
                      className="w-full max-h-96 object-contain py-4 group-hover:scale-102 transition-transform"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Button
                        variant="secondary"
                        className="rounded-xl shadow-xl font-bold"
                      >
                        <Eye className="w-4 h-4 mr-2" /> View Fullscreen
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="border-2 border-rose-200 bg-rose-50/50 p-8 rounded-3xl text-center space-y-3">
                <FileText className="w-10 h-10 text-rose-400 mx-auto" />
                <h3 className="text-lg font-extrabold text-rose-900">
                  Verification Failed
                </h3>
                <p className="text-sm text-rose-700 max-w-md mx-auto">
                  No certificate record matches the name, number, or date
                  provided. Please double-check your credentials.
                </p>
              </Card>
            ))}
        </div>
      )}

      {/* Create / Edit Certificate Modal */}
      <CertificateFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCert(null);
        }}
        certificate={editingCert}
        onSave={fetchCertificates}
      />

      {/* Fullscreen Image Preview Modal */}
      {previewImageUrl && (
        <Modal
          isOpen={!!previewImageUrl}
          onClose={() => setPreviewImageUrl(null)}
          title="Certificate Document Viewer"
          size="lg"
        >
          <div className="p-4 bg-slate-900 flex items-center justify-center rounded-b-2xl">
            <img
              src={api.getImageUrl(previewImageUrl)}
              alt="Full Certificate"
              className="max-h-[75vh] w-auto object-contain rounded-lg shadow-2xl"
            />
          </div>
        </Modal>
      )}
    </div>
  );
}

function filteredTestimonialsLength(arr) {
  return arr.length;
}

function CertificateFormModal({ isOpen, onClose, certificate, onSave }) {
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    certificateNumber: "",
    image: "",
  });

  useEffect(() => {
    if (certificate) {
      setFormData({
        name: certificate.name || "",
        date: certificate.date || "",
        certificateNumber: certificate.certificateNumber || "",
        image: certificate.image || "",
      });
    } else {
      // Default date to today's YYYY-MM-DD
      const today = new Date().toISOString().split("T")[0];
      setFormData({
        name: "",
        date: today,
        certificateNumber: "",
        image: "",
      });
    }
  }, [certificate, isOpen]);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const fd = new FormData();
      fd.append("image", file);
      const res = await api.upload(fd);
      const imageUrl = res.data || res.url;
      setFormData((prev) => ({ ...prev, image: imageUrl }));
      toast.success("Certificate image uploaded successfully");
    } catch (err) {
      toast.error("Image upload failed: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image) {
      toast.error("Please upload a certificate image");
      return;
    }

    try {
      setIsSaving(true);
      if (certificate) {
        await api.certificates.update(certificate.id, formData);
        toast.success("Certificate updated successfully");
      } else {
        await api.certificates.create(formData);
        toast.success("Certificate issued successfully");
      }
      await onSave();
      onClose();
    } catch (error) {
      toast.error(error.message || "Failed to save certificate");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={certificate ? "Edit Certificate Record" : "Issue New Certificate"}
      size="md"
      footer={
        <ModalFooter className="bg-slate-50/50 px-6 py-4">
          <Button
            variant="ghost"
            onClick={onClose}
            type="button"
            disabled={isSaving}
            className="rounded-xl text-slate-500 font-bold"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="certificate-form"
            disabled={isSaving || isUploading}
            className="rounded-xl h-12 px-8 min-w-[160px] shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : certificate ? (
              "Save Changes"
            ) : (
              "Issue Certificate"
            )}
          </Button>
        </ModalFooter>
      }
    >
      <form
        id="certificate-form"
        onSubmit={handleSubmit}
        className="p-6 space-y-6"
      >
        {/* Certificate Image Upload Box */}
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            Certificate Document Image *
          </label>
          <div className="relative group">
            <div className="w-full h-44 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-primary/50">
              {formData.image ? (
                <img
                  src={api.getImageUrl(formData.image)}
                  alt="Certificate Preview"
                  className="w-full h-full object-contain p-2"
                />
              ) : (
                <div className="text-center p-4">
                  <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-600">
                    Click to upload certificate image
                  </p>
                  <p className="text-[10px] font-medium text-slate-400 mt-1">
                    PNG, JPG, or WEBP formats
                  </p>
                </div>
              )}
            </div>
            <input
              type="file"
              id="cert-upload"
              className="hidden"
              accept="image/*"
              onChange={handleFileUpload}
            />
            <label
              htmlFor="cert-upload"
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm text-white text-xs uppercase font-extrabold flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer rounded-2xl transition-all"
            >
              {isUploading
                ? "Uploading File..."
                : formData.image
                  ? "Change Image"
                  : "Upload File"}
            </label>
          </div>
        </div>

        {/* Practitioner / Student Name */}
        <Input
          label="Practitioner / Student Name *"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g. Dr. Jane Smith"
          required
          className="h-12 rounded-xl bg-slate-50"
        />

        {/* Certificate Number */}
        <Input
          label="Certificate Number *"
          value={formData.certificateNumber}
          onChange={(e) =>
            setFormData({ ...formData, certificateNumber: e.target.value })
          }
          placeholder="e.g. AII-2024-001"
          required
          className="h-12 rounded-xl bg-slate-50 font-mono"
        />

        {/* Issue Date */}
        <Input
          label="Issue Date *"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
          className="h-12 rounded-xl bg-slate-50"
        />
      </form>
    </Modal>
  );
}
