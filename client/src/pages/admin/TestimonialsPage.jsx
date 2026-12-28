import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Upload,
  Loader2,
  Quote,
  CheckCircle,
  Play,
  Video,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Card, CardContent } from "@/components/admin/ui/card";
import { Modal, ModalFooter } from "@/components/admin/ui/Modal";
import { toast } from "sonner";
import { api } from "@/services/adminApi";
import { Pagination } from "@/components/admin/ui/pagination";

// Helper to get YouTube thumbnail
const getVideoThumbnail = (url) => {
  if (!url) return null;
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2] && match[2].length === 11
    ? `https://img.youtube.com/vi/${match[2]}/mqdefault.jpg`
    : null;
};

export function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);

  // Pagination Intelligence
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchTestimonials = async () => {
    try {
      setIsLoading(true);
      const res = await api.testimonials.list();
      const data = res.data || res;
      const formattedData = Array.isArray(data)
        ? data.map((t) => ({
            ...t,
            id: t._id || t.id,
          }))
        : [];
      setTestimonials(formattedData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch testimonials");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  // Reset to first page when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const filteredTestimonials = testimonials.filter((t) => {
    const term = searchTerm.toLowerCase();
    const matchesName = t.name?.toLowerCase().includes(term);
    const matchesVideo = t.videoUrl?.toLowerCase().includes(term);
    return matchesName || matchesVideo;
  });

  const totalPages = Math.ceil(filteredTestimonials.length / itemsPerPage);
  const paginatedTestimonials = filteredTestimonials.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this testimonial?")) {
      try {
        await api.testimonials.delete(id);
        setTestimonials(testimonials.filter((t) => t.id !== id));
        toast.success("Testimonial deleted successfully");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const handleEdit = (testimonial) => {
    setEditingTestimonial(testimonial);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-10 pb-10">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                {testimonials.length} Authentic Endorsements
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Student <span className="text-primary">Voice</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Curating clinical success stories and professional impact
            testimonials.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingTestimonial(null);
            setIsModalOpen(true);
          }}
          className="group hover:scale-105 w-full md:w-auto"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          Capture New Feedback
        </Button>
      </div>

      {/* Discovery Layer */}
      <Card className="border-none p-6 bg-white/60 backdrop-blur-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search endorsements by clinician name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all duration-300 font-medium text-sm"
          />
        </div>
      </Card>

      {/* Intelligence Grid */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-32">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Quote className="w-8 h-8 text-primary/30" />
            </div>
          </div>
          <p className="mt-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
            Compiling Success Narratives...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {paginatedTestimonials.length > 0 ? (
            paginatedTestimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="border-none bg-white hover:bg-slate-50/30 transition-all duration-500 group overflow-visible"
              >
                <CardContent className="p-8 relative">
                  {/* Actions Overlay */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <button
                      onClick={() => handleEdit(testimonial)}
                      className="w-9 h-9 flex items-center justify-center bg-white shadow-xl shadow-primary/10 hover:bg-primary hover:text-white text-primary rounded-xl transition-all border border-primary/5"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(testimonial.id)}
                      className="w-9 h-9 flex items-center justify-center bg-white shadow-xl shadow-destructive/10 hover:bg-destructive hover:text-white text-destructive rounded-xl transition-all border border-destructive/5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-5 mb-8">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden shadow-2xl shadow-slate-200 group-hover:scale-110 transition-transform duration-500 border-2 border-white bg-slate-50 flex items-center justify-center bg-slate-900">
                        {testimonial.videoUrl ? (
                          <a
                            href={testimonial.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative w-full h-full flex items-center justify-center group/video cursor-pointer"
                            title="Watch Testimonial"
                          >
                            {getVideoThumbnail(testimonial.videoUrl) ? (
                              <img
                                src={getVideoThumbnail(testimonial.videoUrl)}
                                alt="Video Thumbnail"
                                className="w-full h-full object-cover opacity-50 group-hover/video:opacity-30 transition-opacity"
                              />
                            ) : (
                              <Quote className="w-6 h-6 text-white/20" />
                            )}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-10 h-10 rounded-full bg-primary/90 backdrop-blur-sm shadow-xl shadow-primary/20 flex items-center justify-center text-white group-hover/video:scale-110 group-hover/video:bg-primary transition-all duration-300">
                                <Play className="w-5 h-5 fill-current ml-0.5" />
                              </div>
                            </div>
                            <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-slate-900/80 backdrop-blur-md rounded text-[7px] text-white font-black uppercase flex items-center gap-1 border border-white/10">
                              <ExternalLink className="w-2.5 h-2.5" />
                              Watch
                            </div>
                          </a>
                        ) : (
                          <img
                            src={api.getImageUrl(testimonial.image)}
                            alt={testimonial.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      {testimonial.isVerified && (
                        <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-xl border-4 border-white shadow-lg z-10">
                          <CheckCircle className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="font-extrabold text-slate-800 text-lg group-hover:text-primary transition-colors duration-300 leading-tight truncate"
                        title={testimonial.videoUrl || testimonial.name}
                      >
                        {testimonial.videoUrl
                          ? testimonial.videoUrl
                              .toLowerCase()
                              .includes("instagram.com")
                            ? "Instagram Spotlight"
                            : "Video Spotlight"
                          : testimonial.name}
                      </h3>
                    </div>
                  </div>

                  {testimonial.content && (
                    <div className="relative min-h-[100px]">
                      <Quote className="absolute -top-6 -left-4 w-12 h-12 text-primary/5 rotate-180" />
                      <p className="text-slate-600 text-[15px] leading-relaxed font-medium relative z-10 line-clamp-4 italic">
                        "{testimonial.content}"
                      </p>
                    </div>
                  )}

                  <div className="mt-10 pt-6 border-t border-slate-100 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-tighter">
                        Engagement Epoch
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">
                        {new Date(testimonial.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="px-3 py-1 bg-primary/5 rounded-lg flex items-center gap-2">
                      {testimonial.videoUrl && (
                        <Video className="w-3 h-3 text-primary" />
                      )}
                      <span className="text-[10px] font-black text-primary uppercase tracking-[0.1em]">
                        {testimonial.videoUrl ? "Video Log" : "Photo Entry"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-32 text-center bg-white/40 backdrop-blur-sm rounded-[2.5rem] border-2 border-dashed border-slate-100">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Quote className="w-10 h-10 text-slate-200" />
              </div>
              <h4 className="text-xl font-extrabold text-slate-800 mb-2">
                Narrative Vacuum Detected
              </h4>
              <p className="text-slate-400 font-medium italic text-sm max-w-sm mx-auto">
                We haven't archived any professional success signatures matching
                your parameters yet.
              </p>
              <Button
                variant="outline"
                onClick={() => setIsModalOpen(true)}
                className="mt-8 rounded-2xl"
              >
                Initialize First Endorsement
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
          totalItems={filteredTestimonials.length}
          itemsPerPage={itemsPerPage}
        />
      )}

      {/* Form Modal */}
      <TestimonialFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTestimonial(null);
        }}
        testimonial={editingTestimonial}
        onSave={fetchTestimonials}
      />
    </div>
  );
}

function TestimonialFormModal({ isOpen, onClose, testimonial, onSave }) {
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [mediaType, setMediaType] = useState("image");
  const [formData, setFormData] = useState({
    name: "",
    content: "",
    image: "",
    videoUrl: "",
    isVerified: true,
  });

  useEffect(() => {
    if (testimonial) {
      setFormData({
        name: testimonial.name || "",
        content: testimonial.content || "",
        image: testimonial.image || "",
        videoUrl: testimonial.videoUrl || "",
        isVerified: testimonial.isVerified,
      });
      setMediaType(testimonial.videoUrl ? "video" : "image");
    } else {
      setFormData({
        name: "",
        content: "",
        image: "",
        videoUrl: "",
        isVerified: true,
      });
      setMediaType("image");
    }
  }, [testimonial, isOpen]);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const fd = new FormData();
      fd.append("image", file);
      const res = await api.upload(fd);
      const imageUrl = res.data || res.url;
      setFormData({ ...formData, image: imageUrl, videoUrl: "" }); // XOR: clear video url
      toast.success("Photo uploaded successfully");
    } catch (err) {
      toast.error("Upload failed: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    const payload = {
      ...formData,
      type: mediaType,
      image: mediaType === "image" ? formData.image : undefined,
      videoUrl: mediaType === "video" ? formData.videoUrl : undefined,
      content: mediaType === "image" ? formData.content : undefined,
      name: mediaType === "image" ? formData.name : undefined, // XOR: clear name if video
    };

    try {
      if (testimonial) {
        await api.testimonials.update(testimonial.id, payload);
        toast.success("Testimonial updated");
      } else {
        await api.testimonials.create(payload);
        toast.success("Testimonial added");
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
      title={testimonial ? "Edit Narrative Signature" : "Capture Success Story"}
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
            Dismiss
          </Button>
          <Button
            type="submit"
            form="testimonial-form"
            disabled={isSaving || isUploading}
            className="rounded-xl h-12 px-8 min-w-[160px] shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : testimonial ? (
              "Update"
            ) : (
              "Create"
            )}
          </Button>
        </ModalFooter>
      }
    >
      <form
        id="testimonial-form"
        onSubmit={handleSubmit}
        className="p-6 space-y-6"
      >
        {/* Media Type Switcher */}
        <div className="p-1 bg-slate-50 rounded-2xl border border-slate-100 flex gap-1">
          <button
            type="button"
            onClick={() => setMediaType("image")}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${mediaType === "image" ? "bg-white shadow-lg text-primary border border-primary/10" : "text-slate-400 hover:text-slate-600"}`}
          >
            Portrait Photo
          </button>
          <button
            type="button"
            onClick={() => setMediaType("video")}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${mediaType === "video" ? "bg-white shadow-lg text-primary border border-primary/10" : "text-slate-400 hover:text-slate-600"}`}
          >
            Video Link
          </button>
        </div>

        {mediaType === "image" ? (
          <>
            <div className="flex justify-center mb-4">
              <div className="relative group">
                <div className="w-28 h-28 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden transition-all group-hover:border-primary/50">
                  {formData.image ? (
                    <img
                      src={api.getImageUrl(formData.image)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                      <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                        Select Image
                      </p>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  id="photo-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileUpload}
                />
                <label
                  htmlFor="photo-upload"
                  className="absolute inset-0 bg-primary/60 backdrop-blur-sm text-white text-[10px] uppercase font-black flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer rounded-3xl transition-all"
                >
                  {isUploading ? "Uploading..." : "Replace Visual"}
                </label>
              </div>
            </div>

            <Input
              label="Full Practitioner Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g. Dr. Jane Smith"
              required
              className="h-14 rounded-2xl bg-slate-50 border-slate-100"
            />

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Testimonial Commentary
              </label>
              <textarea
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-[2rem] text-sm font-medium focus:outline-none focus:ring-4 focus:ring-primary/5 focus:bg-white focus:border-primary/20 h-32 transition-all"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                placeholder="Describe the clinical success or learning impact..."
                required
              />
            </div>
          </>
        ) : (
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
              Video Source URL
            </label>
            <Input
              value={formData.videoUrl}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  videoUrl: e.target.value,
                  image: "",
                  content: "",
                  name: "",
                })
              }
              placeholder="YouTube, Vimeo, or Custom Cloud Link"
              required
              className="h-14 rounded-2xl bg-slate-50 border-slate-100 font-medium"
            />
            <p className="text-[9px] text-slate-400 font-medium italic">
              Paste the public shareable link for institutional playback.
            </p>
          </div>
        )}

        <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-emerald-500 shadow-sm border border-emerald-100">
              <CheckCircle className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">
              Verified Endorsement
            </span>
          </div>
          <input
            type="checkbox"
            id="isVerified"
            checked={formData.isVerified}
            onChange={(e) =>
              setFormData({ ...formData, isVerified: e.target.checked })
            }
            className="w-5 h-5 rounded-lg border-emerald-200 text-emerald-500 focus:ring-emerald-200"
          />
        </div>
      </form>
    </Modal>
  );
}
