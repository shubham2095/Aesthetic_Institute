import { useState, useEffect } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Loader2,
  Image as ImageIcon,
  Layout,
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

export function HeroSettingsPage() {
  const [slides, setSlides] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState(null);

  // Pagination Intelligence
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchSlides = async () => {
    try {
      setIsLoading(true);
      const res = await api.hero.list();
      const data = res.data || res;
      setSlides(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch hero slides");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  const totalPages = Math.ceil(slides.length / itemsPerPage);
  const paginatedSlides = slides.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this hero slide?")) {
      try {
        await api.hero.delete(id);
        setSlides(slides.filter((s) => s._id !== id));
        toast.success("Slide deleted successfully");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const handleEdit = (slide) => {
    setEditingSlide(slide);
    setIsModalOpen(true);
  };

  const toggleStatus = async (slide) => {
    try {
      await api.hero.update(slide._id, { isActive: !slide.isActive });
      setSlides(
        slides.map((s) =>
          s._id === slide._id ? { ...s, isActive: !s.isActive } : s,
        ),
      );
      toast.success(`Slide ${!slide.isActive ? "activated" : "deactivated"}`);
    } catch (error) {
      toast.error(error.message || "Status update failed");
    }
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                {slides.length} Management Segments
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Hero <span className="text-primary">Configuration</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Orchestrate your platform's first impression with precision and
            visual excellence.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingSlide(null);
            setIsModalOpen(true);
          }}
          className="group hover:scale-105 w-full md:w-auto"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          Add Hero Segment
        </Button>
      </div>

      {/* Hero Asset Table */}
      <Card className="border-none overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Visual Asset
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Messaging Architecture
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
                  <td colSpan={5} className="px-10 py-24 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Layout className="w-6 h-6 text-primary/30" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                        Accessing Visual Assets...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : paginatedSlides.length > 0 ? (
                paginatedSlides.map((slide) => (
                  <tr
                    key={slide._id}
                    className="hover:bg-primary/[0.02] transition-colors group cursor-default"
                  >
                    <td className="px-10 py-6">
                      <div className="relative overflow-hidden w-24 h-16 rounded-xl shadow-lg border border-slate-100">
                        <img
                          src={api.getImageUrl(slide.image)}
                          className="w-full h-full object-cover"
                          alt=""
                        />
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="max-w-md">
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">
                          {slide.tagline}
                        </p>
                        <p className="text-sm font-bold text-slate-800">
                          {slide.title}
                        </p>
                        <p className="text-[10px] font-medium text-slate-400 truncate">
                          {slide.subtitle}
                        </p>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <button
                        onClick={() => toggleStatus(slide)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border transition-colors ${
                          slide.isActive
                            ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                            : "bg-slate-50 text-slate-400 border-slate-100"
                        }`}
                      >
                        {slide.isActive ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <AlertCircle className="w-3 h-3" />
                        )}
                        <span className="text-[10px] font-black uppercase tracking-wider">
                          {slide.isActive ? "Active" : "Draft"}
                        </span>
                      </button>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => handleEdit(slide)}
                          className="w-10 h-10 flex items-center justify-center bg-white shadow-xl shadow-primary/10 hover:bg-primary hover:text-white text-primary rounded-xl transition-all duration-300 border border-primary/10"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(slide._id)}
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
                  <td colSpan={5} className="px-10 py-32 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-2">
                        <Layout className="w-10 h-10 text-slate-200" />
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-800">
                        No Visual Segments Found
                      </h4>
                      <p className="text-sm font-medium text-slate-400 max-w-xs mx-auto italic">
                        Initialize your platform's presence by adding your first
                        hero slide.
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
          totalItems={slides.length}
          itemsPerPage={itemsPerPage}
        />
      </Card>

      <HeroFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSlide(null);
        }}
        slide={editingSlide}
        onSave={fetchSlides}
      />
    </div>
  );
}

function HeroFormModal({ isOpen, onClose, slide, onSave }) {
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    tagline: "",
    title: "",
    subtitle: "",
    image: "",
    isActive: true,
    order: 0,
  });

  useEffect(() => {
    if (slide) {
      setFormData({
        tagline: slide.tagline || "",
        title: slide.title || "",
        subtitle: slide.subtitle || "",
        image: slide.image || "",
        isActive: slide.isActive ?? true,
        order: slide.order || 0,
      });
    } else {
      setFormData({
        tagline: "",
        title: "",
        subtitle: "",
        image: "",
        isActive: true,
        order: 0,
      });
    }
  }, [slide, isOpen]);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploading(true);
      const fd = new FormData();
      fd.append("image", file);
      const res = await api.upload(fd);
      // Handle both { data: '...' } and { url: '...' } from api.ts response
      const imageUrl = res.data || res.url;
      setFormData({ ...formData, image: imageUrl });
      toast.success("Asset uploaded successfully");
    } catch (err) {
      toast.error("Upload failed: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (slide) {
        await api.hero.update(slide._id, formData);
        toast.success("Segment updated");
      } else {
        await api.hero.create(formData);
        toast.success("Segment created");
      }
      await onSave();
      onClose();
    } catch (error) {
      toast.error(error.message || "Failed to save");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={slide ? "Edit Hero Segment" : "Initialize New Segment"}
      size="xl"
      footer={
        <ModalFooter className="bg-[#F9FAFB] border-t border-[#F3F4F6] p-8">
          <Button
            variant="outline"
            onClick={onClose}
            type="button"
            disabled={isSaving}
            className="rounded-2xl"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="hero-form"
            disabled={isSaving || isUploading}
            className="rounded-2xl px-8"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : null}
            {slide ? "Save Changes" : "Create Segment"}
          </Button>
        </ModalFooter>
      }
    >
      <form id="hero-form" onSubmit={handleSubmit} className="p-8 space-y-8">
        {/* Visual Asset Upload */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-[#374151]">
            Background Asset
          </label>
          <div className="relative group w-full h-48 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden transition-all duration-500 hover:border-primary/50">
            {formData.image ? (
              <img
                src={api.getImageUrl(formData.image)}
                className="w-full h-full object-cover"
                alt=""
              />
            ) : (
              <div className="text-center">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-3">
                  <ImageIcon className="w-6 h-6 text-slate-300" />
                </div>
                <span className="text-xs text-[#6B7280]">
                  Supports High-Resolution Visuals
                </span>
              </div>
            )}
            <input
              type="file"
              id="hero-image"
              className="hidden"
              accept="image/*"
              onChange={handleFileUpload}
            />
            <label
              htmlFor="hero-image"
              className="absolute inset-0 bg-slate-900/40 text-white text-[10px] uppercase font-black flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-all duration-300 backdrop-blur-sm"
            >
              {isUploading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Modify Asset"
              )}
            </label>
          </div>
        </div>

        {/* Messaging Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6 md:col-span-2">
            <Input
              label="Architectural Tagline"
              value={formData.tagline}
              onChange={(e) =>
                setFormData({ ...formData, tagline: e.target.value })
              }
              placeholder="e.g. ADVANCED AESTHETIC EXCELLENCE"
            />
            <Input
              label="Primary Narrative Heading"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="e.g. LEARN FROM EXPERTS. GROW WITH PRECISION."
              required
            />
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Secondary Narrative
              </label>
              <textarea
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 transition-all duration-300 h-24"
                value={formData.subtitle}
                onChange={(e) =>
                  setFormData({ ...formData, subtitle: e.target.value })
                }
                placeholder="Supporting context for the main heading..."
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-slate-100"></div>

        <div className="grid grid-cols-2 gap-8">
          <Input
            label="Display Order"
            type="number"
            value={formData.order}
            onChange={(e) =>
              setFormData({ ...formData, order: parseInt(e.target.value) })
            }
          />
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Visibility Status
            </label>
            <div className="flex items-center gap-4 h-[46px]">
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, isActive: !formData.isActive })
                }
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${formData.isActive ? "bg-primary" : "bg-slate-200"}`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${formData.isActive ? "translate-x-5" : "translate-x-0"}`}
                />
              </button>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                {formData.isActive ? "Active Configuration" : "Stored in Draft"}
              </span>
            </div>
          </div>
        </div>
      </form>
    </Modal>
  );
}
