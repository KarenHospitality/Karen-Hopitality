"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Edit3,
  ImageIcon,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";

type MediaItem = {
  _id: string;
  url: string;
  filename: string;
  title: string;
  altText: string;
  category: string;
  width: number;
  height: number;
  sizeBytes: number;
  uploadedBy: string;
  createdAt: string;
};

const CATEGORIES = [
  "All",
  "General",
  "Hero",
  "Services",
  "Chefs",
  "Dining",
  "Kitchen",
];

export default function AdminGalleryPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [q, setQ] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Upload state
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [altText, setAltText] = useState("");
  const [uploadCategory, setUploadCategory] = useState("General");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  // Edit modal state
  const [editing, setEditing] = useState<MediaItem | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAlt, setEditAlt] = useState("");
  const [editCategory, setEditCategory] = useState("General");

  const fetchMedia = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== "All") params.set("category", category);
      if (q.trim()) params.set("q", q.trim());

      const res = await fetch(`/api/admin/media?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.ok && data.media) {
        setItems(data.media);
      }
    } catch (err) {
      console.error("Failed to fetch media:", err);
    } finally {
      setLoading(false);
    }
  }, [category, q]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMedia();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchMedia]);

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) {
      setUploadError("Please select an image file.");
      return;
    }

    setUploadError("");
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", title);
      formData.append("altText", altText);
      formData.append("category", uploadCategory);

      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setItems((prev) => [data.item, ...prev]);
      setFile(null);
      setTitle("");
      setAltText("");
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = async (item: MediaItem) => {
    await navigator.clipboard.writeText(item.url);
    setCopiedId(item._id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openEdit = (item: MediaItem) => {
    setEditing(item);
    setEditTitle(item.title);
    setEditAlt(item.altText);
    setEditCategory(item.category);
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const res = await fetch(`/api/admin/media/${editing._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        altText: editAlt,
        category: editCategory,
      }),
    });
    const data = await res.json();
    if (res.ok && data.item) {
      setItems((prev) =>
        prev.map((m) => (m._id === editing._id ? data.item : m)),
      );
      setEditing(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this image from gallery and disk?")) return;
    const res = await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((m) => m._id !== id));
    }
  };

  const formatKb = (bytes: number) => `${Math.round(bytes / 1024)} KB`;

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="m-0 font-display text-2xl font-semibold text-emerald sm:text-3xl">
          Gallery Management
        </h1>
        <p className="m-0 mt-1 text-sm text-text-muted">
          Upload images (auto-optimized to WebP under{" "}
          <code>/uploads/YYYY/MM/</code>), manage SEO alt text, and copy URLs.
        </p>
      </div>

      {/* Upload Card */}
      <form
        onSubmit={handleUpload}
        className="space-y-4 rounded-[24px] border border-border bg-white p-6 shadow-sm"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-emerald">
          <Upload className="h-4 w-4 text-gold-antique" />
          <span>Upload &amp; Optimize New Image</span>
        </div>

        {uploadError ? (
          <div className="rounded-xl border border-garnet/30 bg-garnet/10 px-4 py-2.5 text-xs font-medium text-garnet">
            {uploadError}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-emerald">
              Image File *
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="w-full rounded-xl border border-border-input bg-ivory/60 px-3 py-2 text-xs text-ink file:mr-3 file:rounded-full file:border-0 file:bg-emerald file:px-3 file:py-1 file:text-xs file:font-semibold file:text-ivory"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-emerald">
              Title / Filename Slug
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Dining Room Setup"
              className="w-full rounded-xl border border-border-input bg-white px-3.5 py-2.5 text-sm text-emerald focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-emerald">
              SEO Alt Text
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Describe the image for SEO"
              className="w-full rounded-xl border border-border-input bg-white px-3.5 py-2.5 text-sm text-emerald focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-emerald">
              Category
            </label>
            <select
              value={uploadCategory}
              onChange={(e) => setUploadCategory(e.target.value)}
              className="w-full rounded-xl border border-border-input bg-white px-3.5 py-2.5 text-sm text-emerald focus:border-gold focus:outline-none"
            >
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-garnet px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-[filter] hover:brightness-110 disabled:opacity-50"
        >
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? "Converting & Uploading…" : "Upload to Gallery"}</span>
        </button>
      </form>

      {/* Filter & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-emerald text-ivory"
                  : "border border-border bg-white text-text-muted hover:border-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px]">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-subtle" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search gallery…"
            className="w-full rounded-full border border-border-input bg-white py-2 pr-4 pl-10 text-xs text-emerald focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="rounded-2xl border border-border bg-white p-12 text-center text-sm text-text-muted">
          Loading gallery…
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border bg-white p-12 text-center text-sm text-text-muted">
          <ImageIcon className="h-8 w-8 text-gold-antique" />
          <span>No gallery images found. Upload your first image above.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-col overflow-hidden rounded-[22px] border border-border bg-white shadow-xs"
            >
              <div className="relative h-48 bg-sand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.altText}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-emerald-deep/85 px-2.5 py-0.5 text-[11px] font-semibold text-gold">
                  {item.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-4">
                <h2 className="m-0 truncate text-sm font-bold text-emerald">
                  {item.title}
                </h2>
                <p className="m-0 line-clamp-2 text-xs text-text-muted">
                  Alt: {item.altText}
                </p>
                <div className="mt-auto flex items-center justify-between pt-2 text-[11px] text-text-subtle">
                  <span>
                    {item.width}×{item.height} · {formatKb(item.sizeBytes)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      title="Copy URL"
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs font-semibold text-emerald hover:bg-mint"
                    >
                      {copiedId === item._id ? (
                        <Check className="h-3.5 w-3.5 text-emerald" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedId === item._id ? "Copied" : "URL"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      aria-label="Edit image metadata"
                      className="cursor-pointer rounded-lg border border-border p-1.5 text-emerald hover:bg-sand"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      aria-label="Delete image"
                      className="cursor-pointer rounded-lg border border-garnet/25 p-1.5 text-garnet hover:bg-garnet hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-deep/70 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-md space-y-4 rounded-[26px] border border-border bg-ivory p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="m-0 text-lg font-extrabold text-emerald">
                Edit Image Details
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-full p-1 text-text-muted hover:text-emerald"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                Title
              </label>
              <input
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full rounded-xl border border-border-input bg-white px-3.5 py-2.5 text-sm text-emerald focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                SEO Alt Text
              </label>
              <input
                type="text"
                required
                value={editAlt}
                onChange={(e) => setEditAlt(e.target.value)}
                className="w-full rounded-xl border border-border-input bg-white px-3.5 py-2.5 text-sm text-emerald focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                Category
              </label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="w-full rounded-xl border border-border-input bg-white px-3.5 py-2.5 text-sm text-emerald focus:border-gold focus:outline-none"
              >
                {CATEGORIES.filter((c) => c !== "All").map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-full border border-border px-4 py-2 text-xs font-semibold text-text-muted hover:bg-sand"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-full bg-garnet px-5 py-2 text-xs font-semibold text-white hover:brightness-110"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
