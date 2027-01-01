"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  ImageIcon,
  Inbox,
  LayoutDashboard,
  MailOpen,
  Users,
} from "lucide-react";
import { useAdminUser } from "./layout";

type DashboardStats = {
  totalLeads: number;
  unreadLeads: number;
  totalUsers: number;
  totalMedia: number;
};

type LeadSummary = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  source: string;
  status: string;
  isRead: boolean;
  createdAt: string;
};

export default function AdminDashboardPage() {
  const currentUser = useAdminUser();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentLeads, setRecentLeads] = useState<LeadSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/dashboard", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.stats) {
          setStats(data.stats);
          setRecentLeads(data.recentLeads || []);
        }
      })
      .catch((err) => console.error("Failed to load dashboard metrics:", err))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (iso: string) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-20 text-emerald">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-emerald border-t-transparent" />
        <span className="text-sm font-semibold text-ink">
          Loading Dashboard Overview…
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-[28px] border border-gold/25 bg-emerald-deep p-7 text-ivory shadow-xl sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-gold">
              <LayoutDashboard className="h-4 w-4" />
              <span>Karen Hospitality CMS</span>
            </div>
            <h1 className="m-0 font-display text-2xl font-semibold tracking-wide text-ivory sm:text-3xl">
              Welcome back, {currentUser?.fullName || "Admin"}
            </h1>
            <p className="m-0 max-w-xl text-sm text-pearl/90">
              Review consultation leads, organize your image gallery, and manage
              team access from one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-emerald/60 px-5 py-2.5 text-xs font-semibold text-ivory no-underline transition-colors hover:bg-emerald"
            >
              <span>View Website</span>
              <ExternalLink className="h-3.5 w-3.5 text-gold" />
            </Link>
            <Link
              href="/admin/leads"
              className="inline-flex items-center gap-2 rounded-full bg-garnet px-5 py-2.5 text-xs font-semibold text-white no-underline shadow-md transition-[filter] hover:brightness-110"
            >
              <Inbox className="h-3.5 w-3.5" />
              <span>Review Leads</span>
              {stats && stats.unreadLeads > 0 ? (
                <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold text-emerald-deep">
                  {stats.unreadLeads} NEW
                </span>
              ) : null}
            </Link>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          href="/admin/leads"
          className="group rounded-[24px] border border-border bg-white p-6 no-underline shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="rounded-2xl bg-mint p-3 text-emerald transition-colors group-hover:bg-emerald group-hover:text-gold">
              <Inbox className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold tracking-wider uppercase text-gold-antique">
              Leads
            </span>
          </div>
          <p className="m-0 mt-4 text-3xl font-extrabold text-emerald">
            {stats?.totalLeads ?? 0}
          </p>
          <p className="m-0 mt-1 text-xs font-medium text-text-muted">
            Total consultation inquiries
          </p>
        </Link>

        <Link
          href="/admin/leads?read=unread"
          className="group rounded-[24px] border border-border bg-white p-6 no-underline shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="rounded-2xl bg-sand p-3 text-gold-antique transition-colors group-hover:bg-garnet group-hover:text-white">
              <MailOpen className="h-6 w-6" />
            </div>
            {stats && stats.unreadLeads > 0 ? (
              <span className="rounded-full bg-garnet/10 px-2.5 py-1 text-[11px] font-bold text-garnet">
                Needs review
              </span>
            ) : (
              <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-bold text-emerald">
                All caught up
              </span>
            )}
          </div>
          <p className="m-0 mt-4 text-3xl font-extrabold text-emerald">
            {stats?.unreadLeads ?? 0}
          </p>
          <p className="m-0 mt-1 text-xs font-medium text-text-muted">
            Unread inquiries
          </p>
        </Link>

        <Link
          href="/admin/media"
          className="group rounded-[24px] border border-border bg-white p-6 no-underline shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="rounded-2xl bg-mint p-3 text-emerald transition-colors group-hover:bg-emerald group-hover:text-gold">
              <ImageIcon className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold tracking-wider uppercase text-gold-antique">
              Gallery
            </span>
          </div>
          <p className="m-0 mt-4 text-3xl font-extrabold text-emerald">
            {stats?.totalMedia ?? 0}
          </p>
          <p className="m-0 mt-1 text-xs font-medium text-text-muted">
            Uploaded WebP assets
          </p>
        </Link>

        <Link
          href="/admin/users"
          className="group rounded-[24px] border border-border bg-white p-6 no-underline shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="rounded-2xl bg-mint p-3 text-emerald transition-colors group-hover:bg-emerald group-hover:text-gold">
              <Users className="h-6 w-6" />
            </div>
            <span className="text-xs font-bold tracking-wider uppercase text-gold-antique">
              Team
            </span>
          </div>
          <p className="m-0 mt-4 text-3xl font-extrabold text-emerald">
            {stats?.totalUsers ?? 0}
          </p>
          <p className="m-0 mt-1 text-xs font-medium text-text-muted">
            CMS user accounts
          </p>
        </Link>
      </div>

      {/* Recent Leads */}
      <div className="rounded-[26px] border border-border bg-white p-6 shadow-sm sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="m-0 text-xl font-extrabold text-emerald">
              Recent Consultation Leads
            </h2>
            <p className="m-0 mt-0.5 text-xs text-text-muted">
              Latest inquiries from Homepage and Contact Us forms
            </p>
          </div>
          <Link
            href="/admin/leads"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald no-underline hover:text-gold-antique"
          >
            <span>Manage All Leads</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-ivory/60 p-10 text-center text-sm text-text-muted">
            No consultation inquiries yet. New submissions will appear here
            automatically.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold tracking-wider uppercase text-gold-antique">
                  <th className="py-3 pr-4">Lead</th>
                  <th className="py-3 pr-4">Location</th>
                  <th className="py-3 pr-4">Source</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {recentLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-ivory/50">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-2">
                        {!lead.isRead ? (
                          <span
                            title="Unread"
                            className="h-2 w-2 shrink-0 rounded-full bg-garnet"
                          />
                        ) : null}
                        <div>
                          <div className="font-bold text-emerald">
                            {lead.name}
                          </div>
                          <div className="text-xs text-text-muted">
                            {lead.email} · {lead.phone}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-text-muted">
                      {lead.location}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-text-muted">
                      {lead.source}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="inline-flex rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-emerald">
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-xs whitespace-nowrap text-text-subtle">
                      {formatDate(lead.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
