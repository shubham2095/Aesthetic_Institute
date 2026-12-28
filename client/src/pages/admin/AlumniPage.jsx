import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Loader2,
  Award,
  CheckCircle,
  Play,
  Video,
  ExternalLink,
  GraduationCap,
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

// Helper to detect if a link is an Instagram link
const isInstagramUrl = (url) => {
  if (!url) return false;
  return url.toLowerCase().includes("instagram.com");
};

export function AlumniPage() {
  const [alumniList, setAlumniList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAlumni, setEditingAlumni] = useState(null);

  // Pagination Intelligence
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchAlumnis = async () => {
    try {
      setIsLoading(true);
      const res = await api.alumni.list();
      const data = res.data || res;
      const formattedData = Array.isArray(data)
        ? data.map((item) => ({
            ...item,
            id: item._id || item.id,
          }))
        : [];
      setAlumniList(formattedData);
    } catch (error) {
      toast.error(error.message || "Failed to fetch alumni list");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAlumnis();
  }, []);

  // Reset to first page when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const filteredAlumni = alumniList.filter((item) =>
    item.videoUrl.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredAlumni.length / itemsPerPage);
  const paginatedAlumni = filteredAlumni.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this alumni entry?")) {
      try {
        await api.alumni.delete(id);
        setAlumniList(alumniList.filter((item) => item.id !== id));
        toast.success("Alumni entry deleted successfully");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const handleEdit = (alumni) => {
    setEditingAlumni(alumni);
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
                {alumniList.length} Professional Alumni Spotlight
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Alumni <span className="text-primary">Spotlight</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Showcasing video success stories and career journeys of our
            graduates.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingAlumni(null);
            setIsModalOpen(true);
          }}
          className="group hover:scale-105 w-full md:w-auto"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          Capture Alumni Video
        </Button>
      </div>

      {/* Discovery Layer */}
      <Card className="border-none p-6 bg-white/60 backdrop-blur-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search alumni by video link..."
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
              <GraduationCap className="w-8 h-8 text-primary/30" />
            </div>
          </div>
          <p className="mt-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
            Loading Success Journeys...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {paginatedAlumni.length > 0 ? (
            paginatedAlumni.map((alumni) => (
              <Card
                key={alumni.id}
                className="border-none bg-white hover:bg-slate-50/30 transition-all duration-500 group overflow-visible"
              >
                <CardContent className="p-8 relative">
                  {/* Actions Overlay */}
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <button
                      onClick={() => handleEdit(alumni)}
                      className="w-9 h-9 flex items-center justify-center bg-white shadow-xl shadow-primary/10 hover:bg-primary hover:text-white text-primary rounded-xl transition-all border border-primary/5"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(alumni.id)}
                      className="w-9 h-9 flex items-center justify-center bg-white shadow-xl shadow-destructive/10 hover:bg-destructive hover:text-white text-destructive rounded-xl transition-all border border-destructive/5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Video Block Representation */}
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-md bg-slate-900 border-2 border-white group-hover:scale-[1.02] transition-transform duration-500 mb-6 flex items-center justify-center">
                    <a
                      href={alumni.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative w-full h-full flex items-center justify-center group/video cursor-pointer"
                      title="Watch Alumni Video"
                    >
                      {getVideoThumbnail(alumni.videoUrl) ? (
                        <img
                          src={getVideoThumbnail(alumni.videoUrl)}
                          alt="Video Thumbnail"
                          className="w-full h-full object-cover opacity-60 group-hover/video:opacity-40 transition-opacity"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center text-center p-4">
                          {isInstagramUrl(alumni.videoUrl) ? (
                            <span className="text-[10px] font-bold text-pink-400 uppercase tracking-widest mb-2 border border-pink-400/20 px-2 py-0.5 rounded-full bg-pink-400/5">
                              Instagram Link
                            </span>
                          ) : (
                            <Video className="w-8 h-8 text-white/20 mb-2" />
                          )}
                          <span className="text-xs text-white/50 font-medium">
                            Click to Play External Link
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-primary/95 backdrop-blur-sm shadow-xl shadow-primary/30 flex items-center justify-center text-white group-hover/video:scale-110 group-hover/video:bg-primary transition-all duration-300">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </div>
                      </div>
                      <div className="absolute bottom-3 right-3 px-2 py-0.5 bg-slate-900/80 backdrop-blur-md rounded text-[8px] text-white font-black uppercase flex items-center gap-1 border border-white/10">
                        <ExternalLink className="w-2.5 h-2.5" />
                        Watch
                      </div>
                    </a>
                  </div>

                  <div className="flex items-center justify-between mb-4 min-w-0">
                    <div className="space-y-1 min-w-0 w-full">
                      <h3
                        className="font-extrabold text-slate-800 text-sm group-hover:text-primary transition-colors duration-300 leading-tight truncate"
                        title={alumni.videoUrl}
                      >
                        {isInstagramUrl(alumni.videoUrl)
                          ? "Instagram Spotlight"
                          : "Video Spotlight"}
                      </h3>
                      {alumni.isVerified && (
                        <div className="flex items-center gap-1.5 text-emerald-600">
                          <CheckCircle className="w-3.5 h-3.5 fill-emerald-100" />
                          <span className="text-[9px] font-bold uppercase tracking-wider">
                            Verified Alumni
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-tighter">
                        Spotlight Created
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">
                        {new Date(alumni.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="px-3 py-1 bg-primary/5 rounded-lg flex items-center gap-2">
                      <Video className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-black text-primary uppercase tracking-[0.1em]">
                        Video Entry
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-32 text-center bg-white/40 backdrop-blur-sm rounded-[2.5rem] border-2 border-dashed border-slate-100">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-slate-200" />
              </div>
              <h4 className="text-xl font-extrabold text-slate-800 mb-2">
                No Spotlights Archived
              </h4>
              <p className="text-slate-400 font-medium italic text-sm max-w-sm mx-auto">
                There are currently no alumni video spotlight entries matching
                your parameters.
              </p>
              <Button
                variant="outline"
                onClick={() => setIsModalOpen(true)}
                className="mt-8 rounded-2xl"
              >
                Launch First Alumni Video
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
          totalItems={filteredAlumni.length}
          itemsPerPage={itemsPerPage}
        />
      )}

      {/* Form Modal */}
      <AlumniFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAlumni(null);
        }}
        alumni={editingAlumni}
        onSave={fetchAlumnis}
      />
    </div>
  );
}

function AlumniFormModal({ isOpen, onClose, alumni, onSave }) {
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    videoUrl: "",
    isVerified: true,
  });

  useEffect(() => {
    if (alumni) {
      setFormData({
        videoUrl: alumni.videoUrl || "",
        isVerified: alumni.isVerified,
      });
    } else {
      setFormData({
        videoUrl: "",
        isVerified: true,
      });
    }
  }, [alumni, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      if (alumni) {
        await api.alumni.update(alumni.id, formData);
        toast.success("Alumni profile updated");
      } else {
        await api.alumni.create(formData);
        toast.success("Alumni profile added");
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
      title={alumni ? "Modify Alumni Spotlight" : "Capture Alumni Spotlight"}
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
            form="alumni-form"
            disabled={isSaving}
            className="rounded-xl h-12 px-8 min-w-[160px] shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : alumni ? (
              "Update"
            ) : (
              "Create"
            )}
          </Button>
        </ModalFooter>
      }
    >
      <form id="alumni-form" onSubmit={handleSubmit} className="p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Video Source URL
          </label>
          <Input
            value={formData.videoUrl}
            onChange={(e) =>
              setFormData({ ...formData, videoUrl: e.target.value })
            }
            placeholder="YouTube link (embed/share) or Instagram URL"
            required
            className="h-14 rounded-2xl bg-slate-50 border-slate-100 font-medium"
          />
          <p className="text-[9px] text-slate-400 font-medium italic">
            Paste the YouTube or Instagram share link for alumni highlights.
          </p>
        </div>

        <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-emerald-500 shadow-sm border border-emerald-100">
              <CheckCircle className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">
              Verified Graduate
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
