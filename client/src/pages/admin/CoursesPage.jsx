import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Upload,
  Loader2,
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  Award,
  Layers,
  ShieldCheck,
  Tag,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Card } from "@/components/admin/ui/card";
import { Modal, ModalFooter } from "@/components/admin/ui/Modal";
import { Select } from "@/components/admin/ui/select";
import { toast } from "sonner";
import { api } from "@/services/adminApi";
import { Pagination } from "@/components/admin/ui/pagination";

export function CoursesPage() {
  const [searchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(
    searchParams.get("search") || "",
  );
  const [filterTrack, setFilterTrack] = useState("all");
  const [filterMode, setFilterMode] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  // Pagination Intelligence
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const fetchCourses = async () => {
    try {
      setIsLoading(true);
      const data = await api.courses.list();
      let rawArray = [];
      if (Array.isArray(data)) {
        rawArray = data;
      } else if (Array.isArray(data.courses)) {
        rawArray = data.courses;
      } else if (Array.isArray(data.data)) {
        rawArray = data.data;
      }
      const coursesArray = rawArray.map((c) => ({
        ...c,
        id: c.id ?? c._id ?? Math.random().toString(36).substr(2, 9),
      }));
      setCourses(coursesArray);
    } catch (error) {
      toast.error(error.message || "Failed to fetch courses");
      setCourses([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // Reset to first page when searching or filtering
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterTrack, filterMode]);

  const filteredCourses = Array.isArray(courses)
    ? courses.filter((course) => {
        const term = searchTerm.toLowerCase();
        const matchesSearch =
          !term ||
          course.title?.toLowerCase().includes(term) ||
          course.subTitle?.toLowerCase().includes(term) ||
          course.parentCourse?.toLowerCase().includes(term) ||
          course.location?.toLowerCase().includes(term) ||
          course.badge?.toLowerCase().includes(term);

        let matchesTrack = true;
        if (filterTrack === "mfa_all") {
          matchesTrack = Boolean(
            course.isMfaCourse ||
            course.parentCourse === "MFA Course" ||
            course.title === "MFA Course",
          );
        } else if (filterTrack === "mfa_child") {
          matchesTrack = Boolean(
            (course.isMfaCourse || course.parentCourse === "MFA Course") &&
            !course.isParentCourse,
          );
        } else if (filterTrack === "parent") {
          matchesTrack = Boolean(course.isParentCourse);
        } else if (filterTrack === "standalone") {
          matchesTrack = Boolean(
            !course.isMfaCourse &&
            !course.parentCourse &&
            !course.isParentCourse,
          );
        }

        let matchesMode = true;
        if (filterMode !== "all") {
          matchesMode = course.mode?.toLowerCase() === filterMode.toLowerCase();
        }

        return matchesSearch && matchesTrack && matchesMode;
      })
    : [];

  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const paginatedCourses = filteredCourses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this course?")) {
      try {
        await api.courses.delete(id.toString());
        setCourses(courses.filter((c) => c.id !== id));
        toast.success("Course deleted successfully");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setIsAddModalOpen(true);
  };

  const mfaCount = courses.filter(
    (c) => c.isMfaCourse || c.parentCourse === "MFA Course",
  ).length;

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3 mb-1">
            <div className="px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                {courses.length} Programs Cataloged
              </span>
            </div>
            {mfaCount > 0 && (
              <div className="px-3 py-1 bg-purple-50 rounded-full border border-purple-200">
                <span className="text-[10px] font-black text-purple-700 uppercase tracking-[0.2em] flex items-center gap-1">
                  <Layers className="w-3 h-3" /> {mfaCount} MFA Track Courses
                </span>
              </div>
            )}
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Course <span className="text-primary">Curriculum</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Architecting the future of aesthetic medicine education.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingCourse(null);
            setIsAddModalOpen(true);
          }}
          className="group hover:scale-105 w-full md:w-auto"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          Initialize New Course
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-none p-6 bg-white/70 backdrop-blur-xl shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search curriculum, tracks, locations, badges..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all duration-300 font-medium text-sm"
              />
            </div>
          </div>
          <div className="w-full md:w-64">
            <Select
              value={filterTrack}
              onChange={(e) => setFilterTrack(e.target.value)}
              options={[
                { value: "all", label: "All Curriculum Tracks" },
                { value: "mfa_all", label: "MFA Course (Parent & Child)" },
                { value: "mfa_child", label: "MFA Child Courses Only" },
                { value: "parent", label: "Parent Programs Only" },
                { value: "standalone", label: "Standalone Programs" },
              ]}
              className="h-full"
            />
          </div>
          <div className="w-full md:w-56">
            <Select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              options={[
                { value: "all", label: "All Modalities" },
                { value: "Live Model Hands-On", label: "Live Model Hands-On" },
                { value: "Online", label: "Virtual Learning (Online)" },
                { value: "Offline", label: "On-Site Clinical (Offline)" },
                { value: "Hybrid", label: "Hybrid Program" },
              ]}
              className="h-full"
            />
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card className="border-none overflow-hidden p-0 shadow-sm bg-white">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100">
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Asset
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Program & Badges
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Hierarchy / Track
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Batch & Venue
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Duration & Mode
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Investment
                </th>
                <th className="px-6 py-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Operations
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-10 py-24 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-primary/30" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                        Hydrating Curriculum Database...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : paginatedCourses.length > 0 ? (
                paginatedCourses.map((course) => (
                  <tr
                    key={course.id || Math.random()}
                    className="hover:bg-primary/[0.02] transition-colors group cursor-default"
                  >
                    {/* Asset Thumbnail */}
                    <td className="px-6 py-4">
                      <div className="relative overflow-hidden w-16 h-16 rounded-xl shadow-sm border border-slate-100 group-hover:scale-105 transition-transform duration-300">
                        {course.cardImage || course.coverImage ? (
                          <img
                            src={api.getImageUrl(
                              course.cardImage || course.coverImage,
                            )}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-slate-300" />
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Program & Badges */}
                    <td className="px-6 py-4">
                      <div className="max-w-xs space-y-1">
                        <p className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors duration-300 leading-tight">
                          {course.title}
                        </p>
                        {course.subTitle && (
                          <p className="text-xs font-medium text-slate-500">
                            {course.subTitle}
                          </p>
                        )}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {course.badge && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                              <Award className="w-3 h-3 text-amber-500" />
                              {course.badge}
                            </span>
                          )}
                          {course.certificateBadge && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              <ShieldCheck className="w-3 h-3 text-emerald-500" />
                              {course.certificateBadge}
                            </span>
                          )}
                          {course.curriculumTopics &&
                            course.curriculumTopics.length > 0 && (
                              <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                                {course.curriculumTopics.length} Modules
                              </span>
                            )}
                        </div>
                      </div>
                    </td>

                    {/* Hierarchy / Track */}
                    <td className="px-6 py-4">
                      {course.isParentCourse ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
                          <Layers className="w-3.5 h-3.5 text-indigo-600" />
                          Flagship Parent Course
                        </div>
                      ) : course.parentCourse || course.isMfaCourse ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-purple-50 text-purple-700 border border-purple-200">
                          <Tag className="w-3.5 h-3.5 text-purple-600" />
                          Parent Program: {course.parentCourse || "MFA Course"}
                        </div>
                      ) : (
                        <span className="text-[11px] font-semibold text-slate-400">
                          Standalone Course
                        </span>
                      )}
                    </td>

                    {/* Batch & Venue */}
                    <td className="px-6 py-4">
                      {course.dates || course.location ? (
                        <div className="space-y-1">
                          {course.dates && (
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                              <Calendar className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                              <span>{course.dates}</span>
                            </div>
                          )}
                          {course.location && (
                            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                              <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                              <span>{course.location}</span>
                            </div>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">
                          Rolling Enrollment
                        </span>
                      )}
                    </td>

                    {/* Duration & Mode */}
                    <td className="px-6 py-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>{course.duration || "Self-Paced"}</span>
                        </div>
                        {course.mode && (
                          <div
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                              course.mode.toLowerCase().includes("online")
                                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                : course.mode.toLowerCase().includes("offline")
                                  ? "bg-orange-50 text-orange-600 border border-orange-100"
                                  : "bg-primary/5 text-primary border border-primary/10"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                course.mode.toLowerCase().includes("online")
                                  ? "bg-emerald-500"
                                  : course.mode
                                        .toLowerCase()
                                        .includes("offline")
                                    ? "bg-orange-500"
                                    : "bg-primary"
                              }`}
                            ></span>
                            {course.mode}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Investment & EMI */}
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="text-xs font-black text-slate-900 bg-slate-50 px-2.5 py-1 rounded-md inline-block">
                          {course.fee || "EMI Available"}
                        </div>
                        {course.emiAvailable !== false && (
                          <div className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> EMI Available
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Operations */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(course)}
                          className="w-9 h-9 flex items-center justify-center bg-white shadow-sm hover:bg-primary hover:text-white text-primary rounded-xl transition-all duration-200 border border-slate-200"
                          title="Edit Blueprint"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(course.id)}
                          className="w-9 h-9 flex items-center justify-center bg-white shadow-sm hover:bg-destructive hover:text-white text-destructive rounded-xl transition-all duration-200 border border-slate-200"
                          title="Delete Course"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-10 py-32 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-2">
                        <BookOpen className="w-10 h-10 text-slate-200" />
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-800">
                        Curriculum Void Detected
                      </h4>
                      <p className="text-sm font-medium text-slate-400 max-w-xs mx-auto italic">
                        No educational assets match your current intelligence
                        parameters.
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
          totalItems={filteredCourses.length}
          itemsPerPage={itemsPerPage}
        />
      </Card>

      {/* Add/Edit Course Modal */}
      <CourseFormModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingCourse(null);
        }}
        course={editingCourse}
        onSave={async (courseData) => {
          try {
            if (editingCourse) {
              const updated = await api.courses.update(
                editingCourse.id.toString(),
                courseData,
              );
              setCourses(
                courses.map((c) =>
                  c.id === (updated.id ?? updated._id ?? editingCourse.id)
                    ? { ...c, ...updated }
                    : c,
                ),
              );
              toast.success("Course updated successfully");
            } else {
              const created = await api.courses.create(courseData);
              const formattedCreated = {
                ...created,
                id: created.id ?? created._id ?? Date.now(),
              };
              setCourses([formattedCreated, ...courses]);
              toast.success("Course added successfully");
            }
            setIsAddModalOpen(false);
            setEditingCourse(null);
            fetchCourses();
          } catch (error) {
            toast.error(error.message || "Failed to save course");
          }
        }}
      />
    </div>
  );
}

function CourseFormModal({ isOpen, onClose, course, onSave }) {
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const initialFormData = {
    title: "",
    slug: "",
    subTitle: "",
    parentCourse: "",
    isParentCourse: false,
    isMfaCourse: false,
    badge: "",
    certificateBadge: "",
    dates: "",
    location: "Delhi",
    emiAvailable: true,
    duration: "",
    mode: "Live Model Hands-On",
    fee: "EMI Option Available",
    eligibleShort: "Doctors, Dentists, Nurses, Medical Professionals",
    whoCanApply: "Doctors, Dentists, Nurses, Medical Professionals",
    cardImage: "",
    curriculumTopics: [],
  };

  const [formData, setFormData] = useState(initialFormData);
  const [curriculumItems, setCurriculumItems] = useState([
    { id: 1, title: "", image: "", subTopics: [""] },
  ]);

  useEffect(() => {
    if (course) {
      setFormData({
        title: course.title || course.course_name || "",
        slug: course.slug || "",
        subTitle: course.subTitle || "",
        parentCourse: course.parentCourse || "",
        isParentCourse: Boolean(course.isParentCourse),
        isMfaCourse: Boolean(course.isMfaCourse),
        badge: course.badge || "",
        certificateBadge: course.certificateBadge || "",
        dates: course.dates || "",
        location: course.location || "Delhi",
        emiAvailable: course.emiAvailable ?? true,
        duration: course.duration || "",
        mode: course.mode || "Live Model Hands-On",
        fee: course.fee || "EMI Option Available",
        eligibleShort:
          course.eligibleShort ||
          (Array.isArray(course.eligible) ? course.eligible.join(", ") : ""),
        whoCanApply:
          course.whoCanApply ||
          (Array.isArray(course.eligible) ? course.eligible.join(", ") : ""),
        cardImage: course.cardImage || course.coverImage || "",
      });

      if (course.curriculumTopics && course.curriculumTopics.length > 0) {
        setCurriculumItems(
          course.curriculumTopics.map((t, idx) => ({
            id: idx + 1,
            title: t.title,
            image: t.image || "",
            subTopics:
              Array.isArray(t.subTopics) && t.subTopics.length > 0
                ? [...t.subTopics]
                : [""],
          })),
        );
      } else {
        setCurriculumItems([{ id: 1, title: "", image: "", subTopics: [""] }]);
      }
    } else {
      setFormData(initialFormData);
      setCurriculumItems([{ id: 1, title: "", image: "", subTopics: [""] }]);
    }
  }, [course, isOpen]);

  const handleFileUpload = async (e, target) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const fd = new FormData();
      fd.append("image", file);
      const res = await api.upload(fd);
      const imageUrl = res.data || res.url || "";

      if (target === "cardImage") {
        setFormData((prev) => ({ ...prev, cardImage: imageUrl }));
      } else {
        const newItems = [...curriculumItems];
        newItems[target].image = imageUrl;
        setCurriculumItems(newItems);
      }
      toast.success("Image uploaded successfully");
    } catch (err) {
      toast.error("Upload failed: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleParentCourseChange = (val) => {
    if (val === "MFA Course") {
      setFormData((prev) => ({
        ...prev,
        parentCourse: "MFA Course",
        isMfaCourse: true,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        parentCourse: "",
        isMfaCourse: prev.isParentCourse ? true : false,
      }));
    }
  };

  const handleIsParentToggle = (checked) => {
    setFormData((prev) => ({
      ...prev,
      isParentCourse: checked,
      isMfaCourse: checked ? true : Boolean(prev.parentCourse),
      parentCourse: checked ? "MFA Course" : prev.parentCourse,
      badge: checked && !prev.badge ? "Flagship Master Course" : prev.badge,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const cleanedTopics = curriculumItems
        .filter((i) => i.title && i.title.trim() !== "")
        .map((item) => ({
          title: item.title.trim(),
          image: item.image || "",
          subTopics: (item.subTopics || []).filter((s) => s && s.trim() !== ""),
        }));

      await onSave({
        ...formData,
        coverImage: formData.cardImage,
        curriculumTopics: cleanedTopics,
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={course ? "Edit Course Blueprint" : "Initialize New Course"}
      size="xl"
      footer={
        <ModalFooter className="bg-slate-50 border-t border-slate-100">
          <Button
            variant="outline"
            onClick={onClose}
            type="button"
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="course-form"
            disabled={isSaving || isUploading}
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : null}
            {course ? "Update Program" : "Save & Publish Program"}
          </Button>
        </ModalFooter>
      }
    >
      <form id="course-form" onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" /> 1. Basic Program Identification
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Course Title / Course Name"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="e.g., Masters in Injectable Course"
              required
            />
            <Input
              label="Slug (URL identifier)"
              value={formData.slug}
              onChange={(e) =>
                setFormData({ ...formData, slug: e.target.value })
              }
              placeholder="e.g., masters-in-injectable-course"
            />
          </div>

          <Input
            label="Course Subtitle"
            value={formData.subTitle}
            onChange={(e) =>
              setFormData({ ...formData, subTitle: e.target.value })
            }
            placeholder="e.g., Master in Facial Aesthetics & Clinical Cosmetology Track"
          />
        </div>

        {/* Hierarchy & Parent Program */}
        <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-purple-700 flex items-center gap-1.5">
            <Layers className="w-4 h-4" /> 2. MFA Program Hierarchy & Tracks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <Select
              label="Parent Program Track"
              value={formData.parentCourse || ""}
              onChange={(e) => handleParentCourseChange(e.target.value)}
              options={[
                { value: "", label: "None (Standalone Course)" },
                {
                  value: "MFA Course",
                  label: "MFA Course (Master Fellowship in Facial Aesthetics)",
                },
              ]}
            />

            <div className="flex items-center gap-3 pt-5">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={Boolean(formData.isParentCourse)}
                  onChange={(e) => handleIsParentToggle(e.target.checked)}
                  className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 border-gray-300"
                />
                <span className="text-xs font-bold text-slate-700">
                  Mark as Flagship Parent Course (MFA Course)
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Batch Dates, Location & Badges */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> 3. Batch Schedule, Venue &
            Accreditations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Batch Dates"
              value={formData.dates}
              onChange={(e) =>
                setFormData({ ...formData, dates: e.target.value })
              }
              placeholder="e.g., 22nd - 24th June 2026"
            />
            <Input
              label="Location / Venue"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              placeholder="e.g., Delhi"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Course Badge"
              value={formData.badge}
              onChange={(e) =>
                setFormData({ ...formData, badge: e.target.value })
              }
              placeholder="e.g., MFA Course Track / Govt. Certified"
            />
            <Input
              label="Certificate Badge"
              value={formData.certificateBadge}
              onChange={(e) =>
                setFormData({ ...formData, certificateBadge: e.target.value })
              }
              placeholder="e.g., Govt. of India Certificate Provided"
            />
          </div>
        </div>

        {/* Duration, Mode & Investment */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
            <Clock className="w-4 h-4" /> 4. Logistics, Modality & Tuition
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Duration"
              value={formData.duration}
              onChange={(e) =>
                setFormData({ ...formData, duration: e.target.value })
              }
              placeholder="e.g., 3 Days Extensive Course"
            />
            <Select
              label="Mode"
              value={formData.mode}
              onChange={(e) =>
                setFormData({ ...formData, mode: e.target.value })
              }
              options={[
                { value: "Live Model Hands-On", label: "Live Model Hands-On" },
                { value: "Offline", label: "Offline (Clinical On-Site)" },
                { value: "Online", label: "Online (Virtual)" },
                { value: "Hybrid", label: "Hybrid" },
              ]}
            />
            <Input
              label="Fee / Tuition"
              value={formData.fee}
              onChange={(e) =>
                setFormData({ ...formData, fee: e.target.value })
              }
              placeholder="e.g., EMI Option Available"
            />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formData.emiAvailable !== false}
                onChange={(e) =>
                  setFormData({ ...formData, emiAvailable: e.target.checked })
                }
                className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300"
              />
              <span className="text-xs font-semibold text-slate-700">
                EMI Financing Available for Candidates
              </span>
            </label>
          </div>
        </div>

        {/* Eligibility */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
            <Award className="w-4 h-4" /> 5. Target Audience & Eligibility
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Short Eligibility"
              value={formData.eligibleShort}
              onChange={(e) =>
                setFormData({ ...formData, eligibleShort: e.target.value })
              }
              placeholder="e.g., Doctors, Dentists, Nurses, Medical Professionals"
            />
            <Input
              label="Who Can Apply"
              value={formData.whoCanApply}
              onChange={(e) =>
                setFormData({ ...formData, whoCanApply: e.target.value })
              }
              placeholder="e.g., Doctors, Dentists, Nurses, Medical Professionals"
            />
          </div>
        </div>

        {/* Card Image Upload */}
        <div className="space-y-2">
          <label className="block text-xs font-black uppercase tracking-widest text-primary">
            6. Program Cover / Card Image
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 border-2 border-dashed border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors">
            {formData.cardImage ? (
              <div className="relative group">
                <img
                  src={api.getImageUrl(formData.cardImage)}
                  alt="Preview"
                  className="w-20 h-20 rounded-xl object-cover shadow-sm border border-slate-200"
                />
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, cardImage: "" })}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <div className="w-20 h-20 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                <Upload className="w-6 h-6" />
              </div>
            )}
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-3">
                <input
                  type="file"
                  id="cardImage"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, "cardImage")}
                />
                <label
                  htmlFor="cardImage"
                  className="inline-flex items-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors shadow-sm"
                >
                  {isUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Plus className="w-4 h-4 mr-2" />
                  )}
                  {formData.cardImage ? "Change Image" : "Upload Image"}
                </label>
                <span className="text-xs text-slate-400">
                  or enter relative path:
                </span>
              </div>
              <input
                type="text"
                value={formData.cardImage}
                onChange={(e) =>
                  setFormData({ ...formData, cardImage: e.target.value })
                }
                placeholder="e.g. /uploads/home1/Permanent-Makeup.jpg"
                className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Curriculum Topics Builder with Subtopics */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> 7. Curriculum Modules & Detailed
              Subtopics
            </h3>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 text-xs font-bold text-primary border-primary/20 hover:bg-primary/5"
              onClick={() =>
                setCurriculumItems([
                  ...curriculumItems,
                  {
                    id: Date.now(),
                    title: "",
                    image: "",
                    subTopics: [""],
                  },
                ])
              }
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add Curriculum Module
            </Button>
          </div>

          <div className="space-y-4">
            {curriculumItems.map((item, index) => (
              <div
                key={item.id}
                className="p-4 bg-slate-50/80 border border-slate-200 rounded-2xl space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-bold text-xs flex items-center justify-center flex-shrink-0">
                    {index + 1}
                  </div>
                  <input
                    placeholder="Module Title (e.g., Day 1 - Botulinum Toxin or Brow & Lip Artistry)"
                    value={item.title}
                    onChange={(e) => {
                      const newItems = [...curriculumItems];
                      newItems[index].title = e.target.value;
                      setCurriculumItems(newItems);
                    }}
                    className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                  />
                  {curriculumItems.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setCurriculumItems(
                          curriculumItems.filter((_, i) => i !== index),
                        )
                      }
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove Module"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Sub-Topics Builder */}
                <div className="pl-6 border-l-2 border-primary/30 space-y-2 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                      Module Subtopics / Detailed Bullet Points
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const newItems = [...curriculumItems];
                        newItems[index].subTopics = [
                          ...(newItems[index].subTopics || []),
                          "",
                        ];
                        setCurriculumItems(newItems);
                      }}
                      className="text-[11px] font-bold text-primary hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Subtopic Bullet
                    </button>
                  </div>

                  <div className="space-y-2">
                    {(item.subTopics || []).map((sub, subIdx) => (
                      <div key={subIdx} className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary/50 flex-shrink-0" />
                        <input
                          placeholder={`Subtopic ${subIdx + 1} (e.g., Facial Anatomy & Skin Layer Analysis)`}
                          value={sub}
                          onChange={(e) => {
                            const newItems = [...curriculumItems];
                            newItems[index].subTopics[subIdx] = e.target.value;
                            setCurriculumItems(newItems);
                          }}
                          className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                        />
                        {(item.subTopics.length > 1 || sub !== "") && (
                          <button
                            type="button"
                            onClick={() => {
                              const newItems = [...curriculumItems];
                              newItems[index].subTopics = newItems[
                                index
                              ].subTopics.filter((_, sI) => sI !== subIdx);
                              setCurriculumItems(newItems);
                            }}
                            className="p-1 text-slate-400 hover:text-red-500 rounded hover:bg-red-50"
                            title="Delete Subtopic"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
}
