"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePortfolioContent } from "@/components/content-provider";
import { icons } from "@/components/ui/lucide-icons";
import { v4 as uuid } from "uuid";
import {
  ArrowLeft,
  Download,
  FileJson,
  Plus,
  RefreshCw,
  Upload,
  Wand2,
  Trash2,
} from "lucide-react";
import clsx from "classnames";

const iconOptions = Object.keys(icons);

export default function AdminPage() {
  const { content, updateContent, resetContent, importContent } =
    usePortfolioContent();
  const [exportPreview, setExportPreview] = useState("");
  const [importPayload, setImportPayload] = useState("");
  const [activeTab, setActiveTab] = useState<
    "overview" | "services" | "projects" | "testimonials" | "content"
  >("overview");

  const handleThemeChange = (field: keyof typeof content.theme, value: string) =>
    updateContent((prev) => ({
      ...prev,
      theme: { ...prev.theme, [field]: value },
    }));

  const handleProfileChange = (field: keyof typeof content.profile, value: string) =>
    updateContent((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: value },
    }));

  const handleHeroChange = (field: keyof typeof content.hero, value: string) =>
    updateContent((prev) => ({
      ...prev,
      hero: { ...prev.hero, [field]: value },
    }));

  const handleHeroCtaChange = (
    type: "ctaPrimary" | "ctaSecondary",
    field: "label" | "href",
    value: string,
  ) =>
    updateContent((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        [type]: { ...prev.hero[type], [field]: value },
      },
    }));

  const handleContactChange = (
    field: keyof typeof content.contact,
    value: string,
  ) =>
    updateContent((prev) => ({
      ...prev,
      contact: {
        ...prev.contact,
        [field]: value,
      },
    }));

  const updateService = (id: string, field: "title" | "description" | "icon", value: string) =>
    updateContent((prev) => ({
      ...prev,
      services: prev.services.map((service) =>
        service.id === id ? { ...service, [field]: value } : service,
      ),
    }));

  const deleteService = (id: string) =>
    updateContent((prev) => ({
      ...prev,
      services: prev.services.filter((service) => service.id !== id),
    }));

  const addService = () =>
    updateContent((prev) => ({
      ...prev,
      services: [
        ...prev.services,
        {
          id: uuid(),
          title: "New Service",
          description: "Describe the outcomes you deliver.",
          icon: "sparkles",
        },
      ],
    }));

  const updateProject = (
    id: string,
    field:
      | "title"
      | "summary"
      | "category"
      | "description"
      | "image"
      | "link",
    value: string,
  ) =>
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
        project.id === id ? { ...project, [field]: value } : project,
      ),
    }));

  const updateProjectTags = (id: string, value: string) =>
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
        project.id === id
          ? { ...project, tags: value.split(",").map((tag) => tag.trim()).filter(Boolean) }
          : project,
      ),
    }));

  const deleteProject = (id: string) =>
    updateContent((prev) => ({
      ...prev,
      projects: prev.projects.filter((project) => project.id !== id),
    }));

  const addProject = () =>
    updateContent((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: uuid(),
          title: "New Project",
          summary: "Type of work",
          category: "Web App",
          description: "Highlight the impact you created.",
          image:
            "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=1400&q=80",
          tags: ["Tag"],
          link: "https://example.com",
        },
      ],
    }));

  const updateTestimonial = (
    id: string,
    field: "quote" | "client" | "role" | "avatar",
    value: string,
  ) =>
    updateContent((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((testimonial) =>
        testimonial.id === id ? { ...testimonial, [field]: value } : testimonial,
      ),
    }));

  const deleteTestimonial = (id: string) =>
    updateContent((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((testimonial) => testimonial.id !== id),
    }));

  const addTestimonial = () =>
    updateContent((prev) => ({
      ...prev,
      testimonials: [
        ...prev.testimonials,
        {
          id: uuid(),
          quote: "Share the story of your collaboration here.",
          client: "Client Name",
          role: "Role, Company",
          avatar:
            "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=400&q=80",
        },
      ],
    }));

  const exportContent = () => {
    const payload = JSON.stringify(content, null, 2);
    setExportPreview(payload);
  };

  const handleImport = () => {
    try {
      const parsed = JSON.parse(importPayload);
      importContent(parsed);
      setImportPayload("");
    } catch (error) {
      console.error("Import failed", error);
      alert("Invalid JSON payload. Please verify and try again.");
    }
  };

  return (
    <div className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={exportContent}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:border-orange-400 hover:text-orange-200"
            >
              <FileJson size={16} />
              Export JSON
            </button>
            <button
              onClick={resetContent}
              className="inline-flex items-center gap-2 rounded-full border border-red-600/30 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-red-200 transition hover:border-red-500 hover:bg-red-500/10"
            >
              <RefreshCw size={16} />
              Reset defaults
            </button>
          </div>
        </div>

        <div className="glass-panel flex flex-wrap gap-3 p-3">
          <AdminTabButton
            label="Overview"
            icon={<Wand2 size={16} />}
            active={activeTab === "overview"}
            onClick={() => setActiveTab("overview")}
          />
          <AdminTabButton
            label="Services & Skills"
            icon={<Plus size={16} />}
            active={activeTab === "services"}
            onClick={() => setActiveTab("services")}
          />
          <AdminTabButton
            label="Projects"
            icon={<Download size={16} />}
            active={activeTab === "projects"}
            onClick={() => setActiveTab("projects")}
          />
          <AdminTabButton
            label="Testimonials"
            icon={<Upload size={16} />}
            active={activeTab === "testimonials"}
            onClick={() => setActiveTab("testimonials")}
          />
          <AdminTabButton
            label="Content Toolkit"
            icon={<FileJson size={16} />}
            active={activeTab === "content"}
            onClick={() => setActiveTab("content")}
          />
        </div>

        {activeTab === "overview" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass-panel space-y-4 p-6">
              <SectionHeader title="Theme" subtitle="Customize palette tokens." />
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(content.theme).map(([key, value]) => (
                  <label key={key} className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                    {key}
                    <input
                      type="color"
                      value={value}
                      onChange={(event) => handleThemeChange(key as keyof typeof content.theme, event.target.value)}
                      className="h-12 w-full cursor-pointer rounded-xl border border-slate-800/60 bg-slate-950/60"
                    />
                  </label>
                ))}
              </div>
            </div>
            <div className="glass-panel space-y-4 p-6">
              <SectionHeader
                title="Profile"
                subtitle="Hero identity, tagline, and location."
              />
              <div className="grid gap-4">
                <TextInput
                  label="Name"
                  value={content.profile.name}
                  onChange={(value) => handleProfileChange("name", value)}
                />
                <TextInput
                  label="Role"
                  value={content.profile.role}
                  onChange={(value) => handleProfileChange("role", value)}
                />
                <TextInput
                  label="Tagline"
                  value={content.profile.tagline}
                  onChange={(value) => handleProfileChange("tagline", value)}
                />
                <TextInput
                  label="Location"
                  value={content.profile.location}
                  onChange={(value) => handleProfileChange("location", value)}
                />
                <TextInput
                  label="Availability"
                  value={content.profile.availability}
                  onChange={(value) => handleProfileChange("availability", value)}
                />
                <TextInput
                  label="Headshot URL"
                  value={content.profile.headshot}
                  onChange={(value) => handleProfileChange("headshot", value)}
                />
              </div>
            </div>
            <div className="glass-panel space-y-4 p-6 lg:col-span-2">
              <SectionHeader
                title="Hero & Motion"
                subtitle="Manage copy, Spline, and Rive assets."
              />
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Headline"
                  value={content.hero.title}
                  onChange={(value) => handleHeroChange("title", value)}
                />
                <TextInput
                  label="Subtitle"
                  value={content.hero.subtitle}
                  onChange={(value) => handleHeroChange("subtitle", value)}
                />
                <TextArea
                  label="Hero Description"
                  value={content.hero.description}
                  onChange={(value) => handleHeroChange("description", value)}
                />
                <TextInput
                  label="Spline Scene URL"
                  value={content.hero.splineUrl}
                  onChange={(value) => handleHeroChange("splineUrl", value)}
                />
                <TextInput
                  label="Rive Animation URL"
                  value={content.hero.riveUrl}
                  onChange={(value) => handleHeroChange("riveUrl", value)}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Primary CTA Label"
                  value={content.hero.ctaPrimary.label}
                  onChange={(value) => handleHeroCtaChange("ctaPrimary", "label", value)}
                />
                <TextInput
                  label="Primary CTA Link"
                  value={content.hero.ctaPrimary.href}
                  onChange={(value) => handleHeroCtaChange("ctaPrimary", "href", value)}
                />
                <TextInput
                  label="Secondary CTA Label"
                  value={content.hero.ctaSecondary.label}
                  onChange={(value) => handleHeroCtaChange("ctaSecondary", "label", value)}
                />
                <TextInput
                  label="Secondary CTA Link"
                  value={content.hero.ctaSecondary.href}
                  onChange={(value) => handleHeroCtaChange("ctaSecondary", "href", value)}
                />
              </div>
            </div>
            <div className="glass-panel space-y-4 p-6 lg:col-span-2">
              <SectionHeader
                title="Contact"
                subtitle="Channels and social landing pages."
              />
              <div className="grid gap-4 md:grid-cols-2">
                <TextInput
                  label="Headline"
                  value={content.contact.headline}
                  onChange={(value) => handleContactChange("headline", value)}
                />
                <TextInput
                  label="Description"
                  value={content.contact.description}
                  onChange={(value) => handleContactChange("description", value)}
                />
                <TextInput
                  label="Email"
                  value={content.contact.email}
                  onChange={(value) => handleContactChange("email", value)}
                />
                <TextInput
                  label="Phone"
                  value={content.contact.phone}
                  onChange={(value) => handleContactChange("phone", value)}
                />
                <TextInput
                  label="Location"
                  value={content.contact.location}
                  onChange={(value) => handleContactChange("location", value)}
                />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {content.contact.socials.map((social) => (
                  <div key={social.id} className="rounded-2xl border border-slate-800/60 bg-slate-950/60 p-4">
                    <TextInput
                      label="Label"
                      value={social.label}
                      onChange={(value) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            socials: prev.contact.socials.map((item) =>
                              item.id === social.id ? { ...item, label: value } : item,
                            ),
                          },
                        }))
                      }
                    />
                    <TextInput
                      label="URL"
                      value={social.url}
                      onChange={(value) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            socials: prev.contact.socials.map((item) =>
                              item.id === social.id ? { ...item, url: value } : item,
                            ),
                          },
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "services" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <SectionHeader
                title="Service Suites"
                subtitle="Curate the value pillars you deliver."
              />
              <button
                onClick={addService}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:border-orange-400 hover:text-orange-200"
              >
                <Plus size={16} />
                Add Service
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {content.services.map((service) => (
                <div
                  key={service.id}
                  className="rounded-3xl border border-slate-800/60 bg-slate-900/50 p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
                      {service.title}
                    </h3>
                    <button
                      onClick={() => deleteService(service.id)}
                      className="rounded-full border border-red-600/40 p-2 text-red-200 transition hover:border-red-500 hover:bg-red-500/10"
                      aria-label="Delete service"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <TextInput
                    label="Title"
                    value={service.title}
                    onChange={(value) => updateService(service.id, "title", value)}
                  />
                  <TextArea
                    label="Description"
                    value={service.description}
                    onChange={(value) => updateService(service.id, "description", value)}
                  />
                  <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                    Icon
                    <select
                      value={service.icon}
                      onChange={(event) =>
                        updateService(service.id, "icon", event.target.value)
                      }
                      className="rounded-xl border border-slate-800/60 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-orange-400 focus:outline-none"
                    >
                      {iconOptions.map((iconKey) => (
                        <option key={iconKey} value={iconKey}>
                          {iconKey}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ))}
            </div>
            <div className="glass-panel space-y-4 p-6">
              <SectionHeader
                title="Skill Columns"
                subtitle="Update the technologies featured on the site."
              />
              <div className="grid gap-4 md:grid-cols-3">
                {content.skills.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-slate-800/60 bg-slate-950/50 p-4"
                  >
                    <TextInput
                      label="Group Title"
                      value={group.title}
                      onChange={(value) =>
                        updateContent((prev) => ({
                          ...prev,
                          skills: prev.skills.map((item) =>
                            item.id === group.id ? { ...item, title: value } : item,
                          ),
                        }))
                      }
                    />
                    <TextArea
                      label="Items (comma separated)"
                      value={group.items.join(", ")}
                      onChange={(value) =>
                        updateContent((prev) => ({
                          ...prev,
                          skills: prev.skills.map((item) =>
                            item.id === group.id
                              ? {
                                  ...item,
                                  items: value
                                    .split(",")
                                    .map((entry) => entry.trim())
                                    .filter(Boolean),
                                }
                              : item,
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <SectionHeader
                title="Case Studies"
                subtitle="Curate the work showcased on the portfolio."
              />
              <button
                onClick={addProject}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:border-orange-400 hover:text-orange-200"
              >
                <Plus size={16} />
                Add Project
              </button>
            </div>
            <div className="grid gap-4">
              {content.projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-3xl border border-slate-800/60 bg-slate-900/50 p-6"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
                      {project.title}
                    </h3>
                    <button
                      onClick={() => deleteProject(project.id)}
                      className="rounded-full border border-red-600/40 p-2 text-red-200 transition hover:border-red-500 hover:bg-red-500/10"
                      aria-label="Delete project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <TextInput
                      label="Title"
                      value={project.title}
                      onChange={(value) => updateProject(project.id, "title", value)}
                    />
                    <TextInput
                      label="Summary"
                      value={project.summary}
                      onChange={(value) => updateProject(project.id, "summary", value)}
                    />
                    <TextInput
                      label="Category"
                      value={project.category}
                      onChange={(value) => updateProject(project.id, "category", value)}
                    />
                    <TextInput
                      label="Link"
                      value={project.link}
                      onChange={(value) => updateProject(project.id, "link", value)}
                    />
                    <TextInput
                      label="Image URL"
                      value={project.image}
                      onChange={(value) => updateProject(project.id, "image", value)}
                    />
                    <TextArea
                      label="Description"
                      value={project.description}
                      onChange={(value) =>
                        updateProject(project.id, "description", value)
                      }
                    />
                    <TextArea
                      label="Tags (comma separated)"
                      value={project.tags.join(", ")}
                      onChange={(value) => updateProjectTags(project.id, value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "testimonials" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <SectionHeader
                title="Testimonials"
                subtitle="Highlight the impact of your collaborations."
              />
              <button
                onClick={addTestimonial}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 transition hover:border-orange-400 hover:text-orange-200"
              >
                <Plus size={16} />
                Add Testimonial
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {content.testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="rounded-3xl border border-slate-800/60 bg-slate-900/50 p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
                      {testimonial.client}
                    </h3>
                    <button
                      onClick={() => deleteTestimonial(testimonial.id)}
                      className="rounded-full border border-red-600/40 p-2 text-red-200 transition hover:border-red-500 hover:bg-red-500/10"
                      aria-label="Delete testimonial"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <TextArea
                    label="Quote"
                    value={testimonial.quote}
                    onChange={(value) =>
                      updateTestimonial(testimonial.id, "quote", value)
                    }
                  />
                  <TextInput
                    label="Client"
                    value={testimonial.client}
                    onChange={(value) =>
                      updateTestimonial(testimonial.id, "client", value)
                    }
                  />
                  <TextInput
                    label="Role"
                    value={testimonial.role}
                    onChange={(value) =>
                      updateTestimonial(testimonial.id, "role", value)
                    }
                  />
                  <TextInput
                    label="Avatar URL"
                    value={testimonial.avatar}
                    onChange={(value) =>
                      updateTestimonial(testimonial.id, "avatar", value)
                    }
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "content" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass-panel space-y-4 p-6">
              <SectionHeader
                title="Export Content"
                subtitle="Copy the JSON to version control or external storage."
              />
              <textarea
                value={exportPreview}
                onChange={(event) => setExportPreview(event.target.value)}
                placeholder="Click export to generate JSON"
                rows={20}
                className="w-full rounded-2xl border border-slate-800/60 bg-slate-950/60 px-4 py-3 text-sm text-white focus:border-orange-400 focus:outline-none"
              />
            </div>
            <div className="glass-panel space-y-4 p-6">
              <SectionHeader
                title="Import Content"
                subtitle="Paste JSON exported from this dashboard to sync environments."
              />
              <textarea
                value={importPayload}
                onChange={(event) => setImportPayload(event.target.value)}
                placeholder="Paste JSON content here"
                rows={20}
                className="w-full rounded-2xl border border-slate-800/60 bg-slate-950/60 px-4 py-3 text-sm text-white focus:border-orange-400 focus:outline-none"
              />
              <button
                onClick={handleImport}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-black transition hover:bg-orange-400"
              >
                Import content
              </button>
              <p className="text-xs text-slate-500">
                Tip: Keep a copy of this JSON in version control to document updates
                between deployments.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

type SectionHeaderProps = {
  title: string;
  subtitle: string;
};

function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.4em] text-slate-500">
        {subtitle}
      </p>
      <h2 className="mt-2 text-xl font-semibold text-white">{title}</h2>
    </div>
  );
}

type TextInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function TextInput({ label, value, onChange }: TextInputProps) {
  return (
    <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-slate-800/60 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-orange-400 focus:outline-none"
      />
    </label>
  );
}

type TextAreaProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function TextArea({ label, value, onChange }: TextAreaProps) {
  return (
    <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
      {label}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="rounded-xl border border-slate-800/60 bg-slate-950/60 px-4 py-2 text-sm text-white focus:border-orange-400 focus:outline-none"
      />
    </label>
  );
}

type AdminTabButtonProps = {
  label: string;
  icon: ReactNode;
  active: boolean;
  onClick: () => void;
};

function AdminTabButton({ label, icon, active, onClick }: AdminTabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] transition",
        active
          ? "bg-orange-500 text-black"
          : "border border-slate-800/60 text-slate-300 hover:border-slate-600 hover:text-white",
      )}
    >
      {icon}
      {label}
    </button>
  );
}
