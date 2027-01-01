"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Check,
  Download,
  Inbox,
  Mail,
  MapPin,
  Phone,
  Search,
  Trash2,
} from "lucide-react";

type LeadStatus = "New" | "Contacted" | "Qualified" | "Closed";

type LeadItem = {
  _id: string;
  source: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  restaurantName?: string;
  targetDate?: string;
  stage?: string;
  services?: string[];
  message: string;
  status: LeadStatus;
  isRead: boolean;
  notes: string;
  createdAt: string;
};

const STATUS_OPTIONS: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Closed",
];

const STATUS_COLORS: Record<LeadStatus, string> = {
  New: "bg-garnet/10 text-garnet border-garnet/25",
  Contacted: "bg-sand text-gold-antique border-gold/40",
  Qualified: "bg-mint text-emerald border-emerald/25",
  Closed: "bg-gray-100 text-gray-600 border-gray-200",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [readFilter, setReadFilter] = useState("all");
  const [selected, setSelected] = useState<LeadItem | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (readFilter !== "all") params.set("read", readFilter);

      const res = await fetch(`/api/admin/leads?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.ok && data.leads) {
        setLeads(data.leads);
      }
    } catch (err) {
      console.error("Failed to fetch leads:", err);
    } finally {
      setLoading(false);
    }
  }, [q, statusFilter, readFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLeads();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchLeads]);

  const updateLead = async (
    id: string,
    payload: Partial<Pick<LeadItem, "isRead" | "status" | "notes">>,
  ) => {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && data.lead) {
        setLeads((prev) =>
          prev.map((item) => (item._id === id ? data.lead : item)),
        );
        if (selected?._id === id) {
          setSelected(data.lead);
        }
      }
    } finally {
      setSavingId(null);
    }
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm("Delete this lead permanently?")) return;
    const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((item) => item._id !== id));
      if (selected?._id === id) setSelected(null);
    }
  };

  const openLead = (lead: LeadItem) => {
    setSelected(lead);
    setNotesDraft(lead.notes || "");
    if (!lead.isRead) {
      updateLead(lead._id, { isRead: true });
    }
  };

  const exportCsv = () => {
    const headers = [
      "Date",
      "Source",
      "Name",
      "Email",
      "Phone",
      "Location",
      "Restaurant",
      "Stage",
      "Target Date",
      "Services",
      "Status",
      "Message",
    ];
    const escape = (v: string) => `"${(v || "").replace(/"/g, '""')}"`;
    const rows = leads.map((l) => [
      new Date(l.createdAt).toISOString(),
      l.source,
      l.name,
      l.email,
      l.phone,
      l.location,
      l.restaurantName || "",
      l.stage || "",
      l.targetDate || "",
      (l.services || []).join("; "),
      l.status,
      l.message,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.map(escape).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `karen-hospitality-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="m-0 font-display text-2xl font-semibold text-emerald sm:text-3xl">
            Leads Management
          </h1>
          <p className="m-0 mt-1 text-sm text-text-muted">
            Track, qualify, and follow up on consultation requests.
          </p>
        </div>

        <button
          type="button"
          onClick={exportCsv}
          disabled={leads.length === 0}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald/25 bg-white px-4 py-2.5 text-xs font-bold text-emerald shadow-xs transition-colors hover:bg-mint disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download className="h-4 w-4 text-gold-antique" />
          <span>Export CSV ({leads.length})</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-white p-4 shadow-xs">
        <div className="relative min-w-[220px] flex-1">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-subtle" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, email, phone, city…"
            className="w-full rounded-xl border border-border-input bg-ivory/60 py-2.5 pr-4 pl-10 text-sm text-emerald placeholder:text-text-subtle focus:border-gold focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-border-input bg-white px-3.5 py-2.5 text-sm font-medium text-emerald focus:border-gold focus:outline-none"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by read state"
          value={readFilter}
          onChange={(e) => setReadFilter(e.target.value)}
          className="rounded-xl border border-border-input bg-white px-3.5 py-2.5 text-sm font-medium text-emerald focus:border-gold focus:outline-none"
        >
          <option value="all">All Inquiries</option>
          <option value="unread">Unread Only</option>
          <option value="read">Read Only</option>
        </select>
      </div>

      {/* Split view: List + Detail */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="space-y-3">
          {loading ? (
            <div className="rounded-2xl border border-border bg-white p-12 text-center text-sm text-text-muted">
              Loading leads…
            </div>
          ) : leads.length === 0 ? (
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-border bg-white p-12 text-center text-sm text-text-muted">
              <Inbox className="h-8 w-8 text-gold-antique" />
              <span>No leads match your filters.</span>
            </div>
          ) : (
            leads.map((lead) => {
              const isSelected = selected?._id === lead._id;
              return (
                <div
                  key={lead._id}
                  onClick={() => openLead(lead)}
                  className={`cursor-pointer rounded-2xl border bg-white p-5 transition-all ${
                    isSelected
                      ? "border-emerald ring-2 ring-gold/40 shadow-md"
                      : "border-border hover:border-gold/70 shadow-xs"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {!lead.isRead ? (
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-garnet" />
                      ) : null}
                      <h2 className="m-0 text-base font-bold text-emerald">
                        {lead.name}
                      </h2>
                    </div>

                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        STATUS_COLORS[lead.status] || STATUS_COLORS.New
                      }`}
                    >
                      {lead.status}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-gold-antique" />
                      {lead.email}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-gold-antique" />
                      {lead.phone}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-gold-antique" />
                      {lead.location}
                    </span>
                  </div>

                  <p className="m-0 mt-2.5 line-clamp-2 text-sm text-ink">
                    {lead.message}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-text-subtle">
                    <span>{lead.source}</span>
                    <span>
                      {new Date(lead.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Detail Panel */}
        <div className="rounded-[24px] border border-border bg-white p-6 shadow-sm lg:sticky lg:top-6">
          {!selected ? (
            <div className="py-16 text-center text-sm text-text-muted">
              Select a lead from the list to view full details, update status,
              or add notes.
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
                <div>
                  <span className="text-[11px] font-bold tracking-wider uppercase text-gold-antique">
                    {selected.source}
                  </span>
                  <h2 className="m-0 mt-0.5 text-xl font-extrabold text-emerald">
                    {selected.name}
                  </h2>
                  <p className="m-0 mt-0.5 text-xs text-text-subtle">
                    Received{" "}
                    {new Date(selected.createdAt).toLocaleString("en-US")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => deleteLead(selected._id)}
                  aria-label="Delete lead"
                  className="cursor-pointer rounded-xl border border-garnet/25 p-2 text-garnet transition-colors hover:bg-garnet hover:text-white"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <strong className="text-emerald">Email:</strong>{" "}
                  <a
                    href={`mailto:${selected.email}`}
                    className="text-emerald underline"
                  >
                    {selected.email}
                  </a>
                </div>
                <div>
                  <strong className="text-emerald">Phone:</strong>{" "}
                  <a
                    href={`tel:${selected.phone}`}
                    className="text-emerald underline"
                  >
                    {selected.phone}
                  </a>
                </div>
                <div>
                  <strong className="text-emerald">Location:</strong>{" "}
                  {selected.location}
                </div>
                {selected.restaurantName ? (
                  <div>
                    <strong className="text-emerald">Restaurant:</strong>{" "}
                    {selected.restaurantName}
                  </div>
                ) : null}
                {selected.stage ? (
                  <div>
                    <strong className="text-emerald">Stage:</strong>{" "}
                    {selected.stage}
                  </div>
                ) : null}
                {selected.targetDate ? (
                  <div>
                    <strong className="text-emerald">Target Date:</strong>{" "}
                    {selected.targetDate}
                  </div>
                ) : null}
                {selected.services && selected.services.length > 0 ? (
                  <div>
                    <strong className="text-emerald">Services:</strong>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {selected.services.map((svc) => (
                        <span
                          key={svc}
                          className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-emerald"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="rounded-2xl border border-border bg-ivory/70 p-4">
                <span className="text-xs font-bold tracking-wider uppercase text-gold-antique">
                  Message
                </span>
                <p className="m-0 mt-1.5 whitespace-pre-wrap text-sm text-ink">
                  {selected.message}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="lead-status"
                    className="mb-1 block text-xs font-bold uppercase text-emerald"
                  >
                    Status
                  </label>
                  <select
                    id="lead-status"
                    value={selected.status}
                    disabled={savingId === selected._id}
                    onChange={(e) =>
                      updateLead(selected._id, {
                        status: e.target.value as LeadStatus,
                      })
                    }
                    className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm font-semibold text-emerald focus:border-gold focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    disabled={savingId === selected._id}
                    onClick={() =>
                      updateLead(selected._id, { isRead: !selected.isRead })
                    }
                    className="w-full cursor-pointer rounded-xl border border-border-input bg-sand/70 px-3 py-2 text-xs font-bold text-emerald transition-colors hover:bg-sand"
                  >
                    {selected.isRead ? "Mark as Unread" : "Mark as Read"}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="lead-notes"
                  className="mb-1 block text-xs font-bold uppercase text-emerald"
                >
                  Internal Notes
                </label>
                <textarea
                  id="lead-notes"
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Add call notes, follow-up date, or proposal status…"
                  className="w-full rounded-xl border border-border-input bg-white p-3 text-sm text-ink focus:border-gold focus:outline-none"
                />
                <button
                  type="button"
                  disabled={savingId === selected._id}
                  onClick={() =>
                    updateLead(selected._id, { notes: notesDraft })
                  }
                  className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-emerald-deep disabled:opacity-50"
                >
                  <Check className="h-3.5 w-3.5 text-gold" />
                  <span>
                    {savingId === selected._id ? "Saving…" : "Save Notes"}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
