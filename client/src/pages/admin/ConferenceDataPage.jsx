import { useState } from "react";
import {
  Save,
  Clock,
  GripVertical,
  ChevronDown,
  Upload,
  Trash2,
  Plus,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/admin/ui/button";
import { api } from "@/services/adminApi";
import { useEffect } from "react";
import { Input } from "@/components/admin/ui/input";
import { Card } from "@/components/admin/ui/card";
import { toast } from "sonner";

export function ConferenceDataPage() {
  const [lastSaved, setLastSaved] = useState("Loading...");
  const [hasChanges, setHasChanges] = useState(false);
  const [activeUploadIndex, setActiveUploadIndex] = useState(null);

  const [sections, setSections] = useState([
    {
      id: "conference",
      title: "Conference Core Identification",
      isOpen: true,
      fields: [
        {
          key: "short_name",
          value: "FACCON",
          type: "text",
          label: "Acronym / Short Name",
        },
        {
          key: "full_name",
          value: "Facial Aesthetics and Cosmetology Conference",
          type: "text",
          label: "Official Full Title",
        },
        {
          key: "description",
          value: "",
          type: "textarea",
          label: "Brief Summary",
        },
        {
          key: "hosted_by",
          value: "Aesthetic Institute of India",
          type: "text",
          label: "Host Organization",
        },
        {
          key: "about",
          value: "",
          type: "textarea",
          label: "About the Conference",
        },
        {
          key: "vision",
          value: "",
          type: "textarea",
          label: "Vision & Mission Statement",
        },
      ],
    },
    {
      id: "hero",
      title: "Hero & Visual Branding",
      isOpen: false,
      fields: [
        {
          key: "edition",
          value: "FACCON 2026",
          type: "text",
          label: "Active Edition",
        },
        {
          key: "headline",
          value: "2nd Edition Global Aesthetics Summit",
          type: "text",
          label: "Main Headline",
        },
        {
          key: "tagline",
          value: "",
          type: "textarea",
          label: "Sub-headline / Tagline",
        },
        {
          key: "venue_display",
          value: "Delhi, India",
          type: "text",
          label: "Venue (City/Country)",
        },
        {
          key: "venue_detail",
          value: "Radisson Blu Paschim Vihar",
          type: "text",
          label: "Venue (Hotel/Address)",
        },
        {
          key: "follow_cta",
          value: "",
          type: "text",
          label: "Social Media CTA Text",
        },
      ],
    },
    {
      id: "stats",
      title: "Key Performance Metrics (Stats)",
      isOpen: false,
      fields: [
        {
          key: "attendees",
          value: "1000+",
          type: "text",
          label: "Total Attendees",
        },
        {
          key: "speakers",
          value: "30+",
          type: "text",
          label: "Total Speakers",
        },
        { key: "brands", value: "25+", type: "text", label: "Partner Brands" },
        {
          key: "cde_points",
          value: "12 CDE Points",
          type: "text",
          label: "Accreditation Points",
        },
      ],
    },
    {
      id: "offerings",
      title: "Offerings & Experiences",
      isOpen: false,
      fields: [
        {
          key: "data",
          value: "[]",
          type: "json",
          label: "Offerings List (Array of {title, description})",
        },
      ],
    },
    {
      id: "why_attend",
      title: "Why Attend? (Key Benefits)",
      isOpen: false,
      fields: [
        {
          key: "items",
          value: "[]",
          type: "json",
          label: "Benefits List (Array of strings)",
        },
      ],
    },
    {
      id: "reference_benefits",
      title: "Professional Advantages",
      isOpen: false,
      fields: [
        {
          key: "list",
          value: "[]",
          type: "json",
          label: "Advantages (Array of strings)",
        },
      ],
    },
    {
      id: "audience",
      title: "Target Audience",
      isOpen: false,
      fields: [
        {
          key: "sectors",
          value: "[]",
          type: "json",
          label: "Sectors (Array of strings)",
        },
      ],
    },
    {
      id: "event_2026",
      title: "Event Details (2026)",
      isOpen: false,
      fields: [
        {
          key: "config",
          value: "{}",
          type: "json",
          label: "Event Object ({title, description, location, dates:[]})",
        },
      ],
    },
    {
      id: "workshops",
      title: "Clinical Workshops & Education",
      isOpen: false,
      fields: [
        {
          key: "clinical_workshop_speakers",
          value: "[]",
          type: "json",
          label: "Workshop Speakers (Array of strings)",
        },
        {
          key: "workshop_details",
          value: "[]",
          type: "json",
          label: "Scheduled Workshops (Array of details)",
        },
      ],
    },
    {
      id: "speakers",
      title: "Main Speakers Directory",
      isOpen: false,
      fields: [
        {
          key: "directory",
          value: "[]",
          type: "json",
          label: "Speakers (Array of {name, image})",
        },
      ],
    },
    {
      id: "schedule_days",
      title: "Event Schedule (Timeline)",
      isOpen: false,
      fields: [
        {
          key: "days",
          value: "[]",
          type: "json",
          label: "Days (Array of {label, items:[string]})",
        },
      ],
    },
    {
      id: "faq",
      title: "Frequently Asked Questions",
      isOpen: false,
      fields: [
        {
          key: "questions",
          value: "[]",
          type: "json",
          label: "QA Pairs (Array of {q, a})",
        },
      ],
    },
    {
      id: "social_proof",
      title: "Social Proof & Credibility",
      isOpen: false,
      fields: [
        {
          key: "content",
          value: "{}",
          type: "json",
          label: "Social Proof Object ({headline, body})",
        },
      ],
    },
    {
      id: "registration",
      title: "Registration Configuration",
      isOpen: false,
      fields: [
        {
          key: "settings",
          value: "{}",
          type: "json",
          label: "Reg Settings ({headline, note, submit_label})",
        },
      ],
    },
  ]);

  const toggleSection = (id) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isOpen: !s.isOpen } : s)),
    );
  };

  const updateField = (sectionId, fieldKey, value) => {
    setSections((prev) =>
      prev.map((s) =>
        s.id === sectionId
          ? {
              ...s,
              fields: s.fields.map((f) =>
                f.key === fieldKey ? { ...f, value } : f,
              ),
            }
          : s,
      ),
    );
    setHasChanges(true);
  };

  const handleSpeakerImageUpload = async (e, index, currentValue) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setActiveUploadIndex(index);
      const fd = new FormData();
      fd.append("image", file);
      const res = await api.upload(fd);
      const imageUrl = res.data || res.url || "";

      const speakers = JSON.parse(currentValue);
      speakers[index].image = imageUrl;
      updateField("speakers", "directory", JSON.stringify(speakers, null, 2));
      toast.success("Speaker image updated");
    } catch (err) {
      toast.error("Upload failed: " + err.message);
    } finally {
      setActiveUploadIndex(null);
    }
  };

  const addSpeaker = (currentValue) => {
    let speakers = [];
    try {
      speakers = JSON.parse(currentValue);
    } catch (e) {
      speakers = [];
    }
    speakers.push({ name: "", image: "" });
    updateField("speakers", "directory", JSON.stringify(speakers, null, 2));
  };

  const removeSpeaker = (index, currentValue) => {
    let speakers = JSON.parse(currentValue);
    speakers = speakers.filter((_, i) => i !== index);
    updateField("speakers", "directory", JSON.stringify(speakers, null, 2));
  };

  const updateSpeakerName = (index, name, currentValue) => {
    let speakers = JSON.parse(currentValue);
    speakers[index].name = name;
    updateField("speakers", "directory", JSON.stringify(speakers, null, 2));
  };

  const fetchConferenceData = async () => {
    try {
      const resp = await api.conference.get();
      const dbData = resp?.data || resp;
      if (dbData) {
        setSections((prevSections) => {
          return prevSections.map((section) => {
            let actualDataForSection = dbData[section.id];
            return {
              ...section,
              fields: section.fields.map((field) => {
                let val = "";
                if (field.type === "text" || field.type === "textarea") {
                  val = actualDataForSection?.[field.key] || "";
                } else {
                  const valueToFormat =
                    field.key === "data" ||
                    field.key === "list" ||
                    field.key === "items" ||
                    field.key === "sectors" ||
                    field.key === "config" ||
                    field.key === "directory" ||
                    field.key === "days" ||
                    field.key === "questions" ||
                    field.key === "content" ||
                    field.key === "settings" ||
                    field.key === "clinical_workshop_speakers" ||
                    field.key === "workshop_details"
                      ? field.key === "clinical_workshop_speakers"
                        ? dbData.clinical_workshop_speakers
                        : field.key === "workshop_details"
                          ? dbData.workshops
                          : actualDataForSection
                      : actualDataForSection?.[field.key];

                  val =
                    typeof valueToFormat === "object"
                      ? JSON.stringify(valueToFormat, null, 2)
                      : valueToFormat?.toString() ||
                        (field.type === "json" ? "[]" : "");
                }
                return { ...field, value: val };
              }),
            };
          });
        });
        if (dbData.updatedAt) {
          const date = new Date(dbData.updatedAt.$date || dbData.updatedAt);
          setLastSaved(date.toLocaleString());
        }
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error("Could not load latest intelligence record.");
    }
  };

  useEffect(() => {
    fetchConferenceData();
  }, []);

  const handleSave = async () => {
    try {
      const updateData = {};
      sections.forEach((section) => {
        section.fields.forEach((field) => {
          let parsedValue;
          if (field.type === "json") {
            try {
              parsedValue = JSON.parse(field.value);
            } catch (e) {
              parsedValue = field.value;
            }
          } else {
            parsedValue = field.value;
          }

          if (
            field.key === "data" ||
            field.key === "list" ||
            field.key === "items" ||
            field.key === "sectors" ||
            field.key === "config" ||
            field.key === "directory" ||
            field.key === "days" ||
            field.key === "questions" ||
            field.key === "content" ||
            field.key === "settings"
          ) {
            updateData[section.id] = parsedValue;
          } else if (field.key === "clinical_workshop_speakers") {
            updateData.clinical_workshop_speakers = parsedValue;
          } else if (field.key === "workshop_details") {
            updateData.workshops = parsedValue;
          } else {
            if (!updateData[section.id]) updateData[section.id] = {};
            updateData[section.id][field.key] = parsedValue;
          }
        });
      });

      await api.conference.update(updateData);
      setLastSaved(new Date().toLocaleString());
      setHasChanges(false);
      toast.success("Intelligence record synchronized successfully.");
    } catch (error) {
      toast.error(error.message || "Failed to synchronize changes.");
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-[#F9FAFB]/90 backdrop-blur-xl pb-4 pt-4 border-b border-slate-200 mb-8 -mx-4 px-4 md:-mx-8 md:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 leading-none mb-2">
              Conference <span className="text-primary">Intelligence</span>
            </h1>
            <div className="flex items-center gap-2 text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">
                Sync State: {lastSaved}
              </span>
              {hasChanges && (
                <span className="text-orange-500 text-[10px] font-black uppercase tracking-widest ml-2 animate-pulse">
                  • Modifications Pending
                </span>
              )}
            </div>
          </div>
          <Button
            onClick={handleSave}
            disabled={!hasChanges}
            className="flex items-center gap-2 w-full md:w-auto shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 transition-all font-bold"
          >
            <Save className="w-4 h-4" />
            Synchronize Intelligence
          </Button>
        </div>
      </div>

      {/* Info Card - Premium Styling */}
      <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-none relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -mr-32 -mt-32 rounded-full"></div>
        <div className="p-8 flex items-start gap-6 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center flex-shrink-0 border border-white/10 group-hover:scale-110 transition-transform duration-500">
            <GripVertical className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg mb-2">
              Unified Conference Record
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
              This module manages the core identity, schedules, and clinical
              data for the global summit. Changes made here are applied across
              all public platforms instantly upon synchronization.
            </p>
          </div>
        </div>
      </Card>

      {/* Conference Form Sections */}
      <div className="space-y-4">
        {sections.map((section) => (
          <Card
            key={section.id}
            className={`overflow-hidden border-none transition-all duration-300 ${section.isOpen ? "premium-shadow" : "hover:bg-slate-50"}`}
          >
            {/* Section Header */}
            <div className="w-full flex items-center justify-between px-8 py-6 transition-colors group">
              <button
                onClick={() => toggleSection(section.id)}
                className="flex items-center gap-4 flex-1 text-left"
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${section.isOpen ? "bg-primary border-primary text-white" : "bg-slate-100 border-slate-200 text-slate-400 group-hover:border-primary/30 group-hover:text-primary"}`}
                >
                  {section.id === "speakers" ? (
                    <Plus className="w-4 h-4" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <h3 className="text-slate-800 font-black text-sm uppercase tracking-widest group-hover:text-primary transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    {section.fields.length} Data Points Managed
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-4">
                {section.id === "speakers" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      addSpeaker(
                        section.fields.find((f) => f.key === "directory")
                          ?.value || "[]",
                      )
                    }
                    className="h-8 text-[10px] font-black uppercase tracking-widest hidden md:flex"
                  >
                    <Plus className="w-3 h-3 mr-1" /> Add Speaker
                  </Button>
                )}
                <button
                  onClick={() => toggleSection(section.id)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${section.isOpen ? "rotate-180 bg-slate-100 text-slate-900" : "text-slate-400 group-hover:translate-x-1"}`}
                >
                  <ChevronDown className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Section Content */}
            {section.isOpen && (
              <div className="px-8 pb-8 pt-2 space-y-6 border-t border-slate-50 bg-[#FCFCFD]">
                <div className="grid grid-cols-1 gap-6">
                  {section.fields.map((field) => (
                    <div key={field.key} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">
                          {field.label || field.key}
                        </label>
                        {field.type === "json" && field.key !== "directory" && (
                          <span className="text-[9px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase">
                            JSON Matrix
                          </span>
                        )}
                      </div>

                      {/* Custom UI for Speakers Directory */}
                      {field.key === "directory" ? (
                        <div className="space-y-4 pt-2">
                          {(() => {
                            let speakers = [];
                            try {
                              speakers = JSON.parse(field.value);
                            } catch (e) {}
                            return (
                              <div className="space-y-3">
                                {speakers.map((speaker, idx) => (
                                  <div
                                    key={idx}
                                    className="flex flex-col sm:flex-row items-center gap-4 p-5 bg-white border border-slate-100 rounded-2xl group/item hover:border-primary/20 transition-all shadow-sm"
                                  >
                                    <div className="relative group/avatar">
                                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                                        {speaker.image ? (
                                          <img
                                            src={api.getImageUrl(speaker.image)}
                                            className="w-full h-full object-cover"
                                          />
                                        ) : (
                                          <div className="w-full h-full flex items-center justify-center">
                                            <Upload className="w-5 h-5 text-slate-300" />
                                          </div>
                                        )}
                                      </div>
                                      <input
                                        type="file"
                                        id={`speaker-img-${idx}`}
                                        className="hidden"
                                        accept="image/*"
                                        onChange={(e) =>
                                          handleSpeakerImageUpload(
                                            e,
                                            idx,
                                            field.value,
                                          )
                                        }
                                      />
                                      <label
                                        htmlFor={`speaker-img-${idx}`}
                                        className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/avatar:opacity-100 cursor-pointer transition-opacity rounded-2xl"
                                      >
                                        {activeUploadIndex === idx ? (
                                          <Loader2 className="w-4 h-4 text-white animate-spin" />
                                        ) : (
                                          <Upload className="w-4 h-4 text-white" />
                                        )}
                                      </label>
                                    </div>

                                    <div className="flex-1 w-full">
                                      <input
                                        value={speaker.name}
                                        onChange={(e) =>
                                          updateSpeakerName(
                                            idx,
                                            e.target.value,
                                            field.value,
                                          )
                                        }
                                        placeholder="Speaker Full Name"
                                        className="w-full bg-slate-50 border-none focus:ring-2 ring-primary/20 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800"
                                      />
                                      <div className="flex items-center gap-2 mt-1 px-1">
                                        <label
                                          htmlFor={`speaker-img-${idx}`}
                                          className="text-[9px] font-black text-primary uppercase tracking-widest cursor-pointer hover:underline"
                                        >
                                          {speaker.image
                                            ? "Change Avatar"
                                            : "Upload Avatar"}
                                        </label>
                                        <span className="text-slate-300 text-[8px]">
                                          •
                                        </span>
                                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                                          {speaker.image
                                            ? "Asset Linked"
                                            : "No Asset"}
                                        </span>
                                      </div>
                                    </div>

                                    <button
                                      onClick={() =>
                                        removeSpeaker(idx, field.value)
                                      }
                                      className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                ))}

                                {speakers.length === 0 && (
                                  <div className="text-center py-10 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                      No speakers assigned
                                    </p>
                                    <Button
                                      variant="link"
                                      onClick={() => addSpeaker(field.value)}
                                      className="text-primary font-black text-[10px] uppercase mt-2"
                                    >
                                      + Initialize First Speaker
                                    </Button>
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      ) : (
                        <>
                          {field.type === "text" && (
                            <div className="relative group">
                              <Input
                                placeholder={`Enter ${field.label || field.key}...`}
                                value={field.value}
                                onChange={(e) =>
                                  updateField(
                                    section.id,
                                    field.key,
                                    e.target.value,
                                  )
                                }
                                className="bg-white border-slate-200 focus:border-primary h-12 text-slate-800 font-medium"
                              />
                              <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-focus-within:opacity-100 transition-opacity">
                                <Clock className="w-4 h-4 text-primary/30" />
                              </div>
                            </div>
                          )}

                          {field.type === "textarea" && (
                            <textarea
                              placeholder={`Enter ${field.label || field.key}...`}
                              value={field.value}
                              onChange={(e) =>
                                updateField(
                                  section.id,
                                  field.key,
                                  e.target.value,
                                )
                              }
                              rows={4}
                              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all duration-300 font-medium text-slate-700 leading-relaxed text-sm shadow-sm"
                            />
                          )}

                          {field.type === "json" && (
                            <div className="space-y-2">
                              <textarea
                                value={field.value}
                                onChange={(e) =>
                                  updateField(
                                    section.id,
                                    field.key,
                                    e.target.value,
                                  )
                                }
                                rows={12}
                                className="w-full px-5 py-4 bg-slate-900 border border-slate-800 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all duration-300 font-mono text-[13px] text-emerald-400 leading-relaxed shadow-xl custom-scrollbar"
                                spellCheck={false}
                              />
                              <div className="flex items-center gap-2 p-3 bg-blue-50/50 rounded-lg border border-blue-100/50">
                                <Clock className="w-3.5 h-3.5 text-blue-400" />
                                <p className="text-[10px] font-bold text-blue-600/70 uppercase tracking-widest">
                                  Intelligence Engine: Structured Data Node.
                                  Ensure valid JSON format for stable
                                  synchronization.
                                </p>
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Floating Save Bar */}
      {hasChanges && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] z-50">
          <div className="bg-slate-900 p-2 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border border-slate-800 backdrop-blur-md animate-in slide-in-from-bottom-5 duration-500">
            <div className="flex items-center justify-between px-6 py-2">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                  Unsaved Intelligence
                </span>
                <span className="text-white text-xs font-bold leading-none">
                  Record out of sync
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => setHasChanges(false)}
                  className="text-slate-400 hover:text-white hover:bg-white/10 text-xs font-bold transition-all px-4"
                >
                  Discard
                </Button>
                <Button
                  onClick={handleSave}
                  className="bg-primary hover:bg-primary/90 text-white font-black text-xs px-6 py-5 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  SYNC NOW
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
