import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Upload,
  Loader2,
  FileText,
  Calendar,
  User as UserIcon,
  Tag,
  HelpCircle,
  Eye,
} from "lucide-react";
import ReactQuill from 'react-quill-new';
import "react-quill-new/dist/quill.snow.css";
import { Button } from "@/components/admin/ui/button";
import { Input } from "@/components/admin/ui/input";
import { Card } from "@/components/admin/ui/card";
import { Modal, ModalFooter } from "@/components/admin/ui/Modal";
import { toast } from "sonner";
import { api } from "@/services/adminApi";
import { Pagination } from "@/components/admin/ui/pagination";

export function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);

  // Pagination Intelligence
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchBlogs = async () => {
    try {
      setIsLoading(true);
      const res = await api.blogs.list();
      const data = res.data || res;
      setBlogs(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch blogs");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Reset to first page when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const filteredBlogs = blogs.filter(
    (b) =>
      b.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.category?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const paginatedBlogs = filteredBlogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this blog post?")) {
      try {
        await api.blogs.delete(id);
        setBlogs(blogs.filter((b) => (b._id || b.id) !== id));
        toast.success("Blog deleted successfully");
      } catch (error) {
        toast.error(error.message || "Delete failed");
      }
    }
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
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
                {blogs.length} Published Insights
              </span>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-slate-900">
            Content <span className="text-primary">Intelligence</span>
          </h1>
          <p className="text-slate-500 font-medium italic text-sm">
            Curating clinical excellence and industry-leading specialized
            knowledge.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingBlog(null);
            setIsModalOpen(true);
          }}
          className="group hover:scale-105 w-full md:w-auto"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform duration-300" />
          Draft New Article
        </Button>
      </div>

      {/* Filters & Discovery */}
      <Card className="border-none p-6 bg-white/60 backdrop-blur-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search intelligence database by title or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:bg-white focus:border-primary/20 transition-all duration-300 font-medium text-sm"
          />
        </div>
      </Card>

      {/* Blog Assets Table */}
      <Card className="border-none overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-50">
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Banner Asset
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Article Signature
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Specialty Tag
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Intel Source
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Reach Metric
                </th>
                <th className="px-10 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Publish Date
                </th>
                <th className="px-10 py-5 text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                  Operations
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-10 py-24 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-4 border-slate-100 border-t-primary animate-spin"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <FileText className="w-6 h-6 text-primary/30" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                        Accessing Content Archives...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : paginatedBlogs.length > 0 ? (
                paginatedBlogs.map((blog) => (
                  <tr
                    key={blog._id || blog.id}
                    className="hover:bg-primary/[0.02] transition-colors group cursor-default"
                  >
                    <td className="px-10 py-6">
                      <div className="relative overflow-hidden w-16 h-16 rounded-2xl shadow-lg shadow-slate-200/50 group-hover:scale-105 transition-transform duration-500 border border-slate-100">
                        <img
                          src={api.getImageUrl(blog.image)}
                          className="w-full h-full object-cover"
                          alt=""
                        />
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="max-w-xs">
                        <p className="text-sm font-bold text-slate-800 group-hover:text-primary transition-colors duration-300">
                          {blog.title}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 tracking-wider truncate">
                          /{blog.slug}
                        </p>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/5 text-primary rounded-lg border border-primary/10">
                        <Tag className="w-3 h-3" />
                        <span className="text-[10px] font-black uppercase tracking-wider">
                          {blog.category}
                        </span>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center">
                          <UserIcon className="w-3 h-3 text-slate-400" />
                        </div>
                        <span className="text-xs font-bold text-slate-700">
                          {blog.author || "Institutional Admin"}
                        </span>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg w-fit">
                        <Eye className="w-3 h-3" />
                        <span className="text-[10px] font-black">
                          {blog.views?.toLocaleString() || 0} Assets
                        </span>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">
                        {new Date(blog.publishedDate).toLocaleDateString(
                          undefined,
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          },
                        )}
                      </p>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => handleEdit(blog)}
                          className="w-10 h-10 flex items-center justify-center bg-white shadow-xl shadow-primary/10 hover:bg-primary hover:text-white text-primary rounded-xl transition-all duration-300 border border-primary/10"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(blog._id || blog.id)}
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
                  <td colSpan={7} className="px-10 py-32 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-2">
                        <FileText className="w-10 h-10 text-slate-200" />
                      </div>
                      <h4 className="text-lg font-extrabold text-slate-800">
                        Knowledge Gap Detected
                      </h4>
                      <p className="text-sm font-medium text-slate-400 max-w-xs mx-auto italic">
                        No articles match your current research parameters.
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
          totalItems={filteredBlogs.length}
          itemsPerPage={itemsPerPage}
        />
      </Card>

      {/* Form Modal */}
      <BlogFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBlog(null);
        }}
        blog={editingBlog}
        onSave={fetchBlogs}
      />
    </div>
  );
}

function BlogFormModal({ isOpen, onClose, blog, onSave }) {
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    description: "",
    author: "",
    slug: "",
    keywords: "",
    image: "",
    faqs: [],
  });

  const [activeTab, setActiveTab] = useState("content");

  useEffect(() => {
    if (blog) {
      setFormData({
        title: blog.title || "",
        category: blog.category || "",
        content:
          typeof blog.content === "object"
            ? JSON.stringify(blog.content, null, 2)
            : blog.content || "",
        description: blog.description || "",
        author: blog.author || "",
        slug: blog.slug || "",
        keywords: blog.keywords || "",
        image: blog.image || "",
        faqs: blog.faqs || [],
      });
    } else {
      setFormData({
        title: "",
        category: "",
        content: "",
        description: "",
        author: "Admin",
        slug: "",
        keywords: "",
        image: "",
        faqs: [],
      });
    }
  }, [blog, isOpen]);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setIsUploading(true);
      const fd = new FormData();
      fd.append("image", file);
      const res = await api.upload(fd);
      // Backend returns { success: true, data: "/uploads/..." }
      const imageUrl = res.data || res.url;
      setFormData({ ...formData, image: imageUrl });
      toast.success("Image uploaded successfully");
    } catch (err) {
      toast.error("Upload failed: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const addFaq = () => {
    setFormData({
      ...formData,
      faqs: [...formData.faqs, { question: "", answer: "" }],
    });
  };

  const removeFaq = (index) => {
    setFormData({
      ...formData,
      faqs: formData.faqs.filter((_, i) => i !== index),
    });
  };

  const updateFaq = (index, field, value) => {
    const newFaqs = [...formData.faqs];
    newFaqs[index][field] = value;
    setFormData({ ...formData, faqs: newFaqs });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // Try to parse content as JSON if it looks like it, otherwise send as string
      let processedContent = formData.content;
      try {
        if (
          formData.content.trim().startsWith("{") ||
          formData.content.trim().startsWith("[")
        ) {
          processedContent = JSON.parse(formData.content);
        }
      } catch (e) {
        // Not valid JSON, keep as string
      }
      const submissionData = { ...formData, content: processedContent };

      if (blog) {
        await api.blogs.update(blog._id || blog.id, submissionData);
        toast.success("Article updated");
      } else {
        await api.blogs.create(submissionData);
        toast.success("Article created");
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
      title={blog ? "Edit Article" : "Create New Article"}
      size="xl"
      footer={
        <ModalFooter className="bg-gray-50 border-t border-gray-100 p-4">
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
            form="blog-form"
            disabled={isSaving || isUploading}
          >
            {isSaving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            {blog ? "Save Changes" : "Create Article"}
          </Button>
        </ModalFooter>
      }
    >
      <form id="blog-form" onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Top Section: Title & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Input
              label="Article Title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="e.g. The Future of Medical Aesthetics"
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                placeholder="e.g. Education"
                required
              />
              <Input
                label="Author"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
                placeholder="e.g. Dr. Sarah Jenkins"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#374151] mb-2">
              Featured Image
            </label>
            <div className="relative group w-full h-32 rounded-xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden">
              {formData.image ? (
                <img
                  src={api.getImageUrl(formData.image)}
                  className="w-full h-full object-cover"
                  alt=""
                />
              ) : (
                <div className="text-center">
                  <Upload className="w-6 h-6 text-gray-300 mx-auto mb-1" />
                  <span className="text-[10px] text-gray-400">
                    Upload Banner
                  </span>
                </div>
              )}
              <input
                type="file"
                id="blog-image"
                className="hidden"
                accept="image/*"
                onChange={handleFileUpload}
              />
              <label
                htmlFor="blog-image"
                className="absolute inset-0 bg-black/40 text-white text-[10px] uppercase font-bold flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
              >
                {isUploading ? "Uploading..." : "Change Image"}
              </label>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            type="button"
            onClick={() => setActiveTab("content")}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "content" ? "border-[#4F46E5] text-[#4F46E5]" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4" /> Content
            </div>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("faqs")}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "faqs" ? "border-[#4F46E5] text-[#4F46E5]" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4" /> FAQs
            </div>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("seo")}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "seo" ? "border-[#4F46E5] text-[#4F46E5]" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4" /> SEO & Meta
            </div>
          </button>
        </div>

        {/* Tab Panes */}
        <div className="space-y-4">
          {activeTab === "content" && (
            <div className="space-y-4">
              <div className="space-y-1 blog-editor-container">
                <label className="text-sm font-medium text-[#374151]">
                  Professional Insight Content
                </label>
                <ReactQuill
                  theme="snow"
                  value={formData.content}
                  onChange={(val) => setFormData({ ...formData, content: val })}
                  className="h-72 mb-12"
                  placeholder="Compose your specialized medical insights here..."
                  modules={{
                    toolbar: [
                      [{ header: [1, 2, 3, false] }],
                      ["bold", "italic", "underline", "strike"],
                      [{ list: "ordered" }, { list: "bullet" }],
                      ["link", "blockquote", "code-block"],
                      ["clean"],
                    ],
                  }}
                />
              </div>
            </div>
          )}

          {activeTab === "faqs" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-500 italic">
                  Add frequently asked questions related to this article.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addFaq}
                  className="h-8 text-xs"
                >
                  <Plus className="w-3 h-3 mr-1" /> Add FAQ
                </Button>
              </div>
              <div className="space-y-3">
                {formData.faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 border border-gray-100 rounded-xl relative group/faq"
                  >
                    <button
                      type="button"
                      onClick={() => removeFaq(index)}
                      className="absolute top-2 right-2 p-1 text-gray-300 hover:text-red-500 opacity-0 group-hover/faq:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                    <div className="space-y-3">
                      <input
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium focus:ring-1 focus:ring-indigo-500"
                        placeholder="Question..."
                        value={faq.question}
                        onChange={(e) =>
                          updateFaq(index, "question", e.target.value)
                        }
                      />
                      <textarea
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:ring-1 focus:ring-indigo-500 min-h-[60px]"
                        placeholder="Answer..."
                        value={faq.answer}
                        onChange={(e) =>
                          updateFaq(index, "answer", e.target.value)
                        }
                      />
                    </div>
                  </div>
                ))}
                {formData.faqs.length === 0 && (
                  <div className="text-center py-10 text-gray-300 border-2 border-dashed border-gray-100 rounded-2xl">
                    No FAQs added
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "seo" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-[#374151]">
                    Meta Description
                  </label>
                  <textarea
                    className="w-full p-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5] h-32"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Brief summary for search results..."
                  />
                </div>
              </div>
              <div className="space-y-4">
                <Input
                  label="Keywords"
                  value={formData.keywords}
                  onChange={(e) =>
                    setFormData({ ...formData, keywords: e.target.value })
                  }
                  placeholder="e.g. aesthetics, medical, training"
                  className="mb-4"
                />
                <Input
                  label="Slug (Optional)"
                  value={formData.slug}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                    })
                  }
                  placeholder="e.g. future-of-aesthetics"
                  className="mb-4"
                />
                <div className="p-4 bg-indigo-50 rounded-xl">
                  <h4 className="text-xs font-bold text-indigo-700 uppercase mb-2">
                    Publishing Tools
                  </h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs text-indigo-600">
                      <Calendar className="w-3 h-3" />
                      Set Custom Publish Date Coming Soon
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </form>
    </Modal>
  );
}
