"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Edit3, Plus, ShieldCheck, Trash2, Users, X } from "lucide-react";
import { useAdminUser } from "../layout";

type CmsUser = {
  _id: string;
  fullName: string;
  username: string;
  email: string;
  mobileNumber: string;
  role: string;
  createdAt: string;
};

const ROLES = ["Super Admin", "Manager", "Editor", "Viewer"];

export default function AdminUsersPage() {
  const currentUser = useAdminUser();
  const isSuperAdmin = currentUser?.role === "Super Admin";

  const [users, setUsers] = useState<CmsUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Create modal
  const [showCreate, setShowCreate] = useState(false);
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [role, setRole] = useState("Manager");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  // Edit modal
  const [editing, setEditing] = useState<CmsUser | null>(null);
  const [editFullName, setEditFullName] = useState("");
  const [editMobile, setEditMobile] = useState("");
  const [editRole, setEditRole] = useState("Manager");
  const [editPassword, setEditPassword] = useState("");

  useEffect(() => {
    fetch("/api/admin/users", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data.users) setUsers(data.users);
      })
      .catch((err) => console.error("Failed to fetch users:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          username,
          email,
          mobileNumber,
          role,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create user");

      setUsers((prev) => [data.user, ...prev]);
      setShowCreate(false);
      setFullName("");
      setUsername("");
      setEmail("");
      setMobileNumber("");
      setRole("Manager");
      setPassword("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create user");
    } finally {
      setSaving(false);
    }
  };

  const openEdit = (u: CmsUser) => {
    setError("");
    setEditing(u);
    setEditFullName(u.fullName);
    setEditMobile(u.mobileNumber);
    setEditRole(u.role);
    setEditPassword("");
  };

  const handleUpdate = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setError("");
    setSaving(true);
    try {
      const payload: Record<string, string> = {
        fullName: editFullName,
        mobileNumber: editMobile,
        role: editRole,
      };
      if (editPassword.trim().length > 0) {
        payload.password = editPassword.trim();
      }

      const res = await fetch(`/api/admin/users/${editing._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update user");

      setUsers((prev) =>
        prev.map((u) => (u._id === editing._id ? data.user : u)),
      );
      setEditing(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update user");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this user account?")) return;
    const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      window.alert(data.error || "Unable to delete user");
      return;
    }
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="m-0 font-display text-2xl font-semibold text-emerald sm:text-3xl">
            User Management
          </h1>
          <p className="m-0 mt-1 text-sm text-text-muted">
            Manage Karen Hospitality CMS accounts, roles, and password resets.
          </p>
        </div>

        {isSuperAdmin ? (
          <button
            type="button"
            onClick={() => {
              setError("");
              setShowCreate(true);
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-garnet px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-[filter] hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            <span>Add Team User</span>
          </button>
        ) : null}
      </div>

      {!isSuperAdmin ? (
        <div className="rounded-2xl border border-gold/40 bg-sand/70 px-4 py-3 text-xs font-medium text-emerald">
          Signed in as <strong>{currentUser?.role}</strong>. Only{" "}
          <strong>Super Admin</strong> accounts can create, edit, or delete
          users.
        </div>
      ) : null}

      <div className="rounded-[24px] border border-border bg-white p-6 shadow-sm">
        {loading ? (
          <div className="py-12 text-center text-sm text-text-muted">
            Loading users…
          </div>
        ) : users.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-12 text-center text-sm text-text-muted">
            <Users className="h-8 w-8 text-gold-antique" />
            <span>No users found.</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs font-bold tracking-wider uppercase text-gold-antique">
                  <th className="py-3 pr-4">User</th>
                  <th className="py-3 pr-4">Username</th>
                  <th className="py-3 pr-4">Mobile</th>
                  <th className="py-3 pr-4">Role</th>
                  {isSuperAdmin ? <th className="py-3 text-right">Actions</th> : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-ivory/50">
                    <td className="py-3.5 pr-4">
                      <div className="font-bold text-emerald">{u.fullName}</div>
                      <div className="text-xs text-text-muted">{u.email}</div>
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-ink">
                      @{u.username}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-text-muted">
                      {u.mobileNumber}
                    </td>
                    <td className="py-3.5 pr-4">
                      <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-emerald">
                        <ShieldCheck className="h-3.5 w-3.5 text-gold-antique" />
                        {u.role}
                      </span>
                    </td>
                    {isSuperAdmin ? (
                      <td className="py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(u)}
                            aria-label={`Edit ${u.fullName}`}
                            className="cursor-pointer rounded-lg border border-border p-1.5 text-emerald hover:bg-sand"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          {u._id !== currentUser?.userId ? (
                            <button
                              type="button"
                              onClick={() => handleDelete(u._id)}
                              aria-label={`Delete ${u.fullName}`}
                              className="cursor-pointer rounded-lg border border-garnet/25 p-1.5 text-garnet hover:bg-garnet hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          ) : null}
                        </div>
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create User Modal */}
      {showCreate ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-deep/70 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleCreate}
            className="w-full max-w-md space-y-4 rounded-[26px] border border-border bg-ivory p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="m-0 text-lg font-extrabold text-emerald">
                Add Team User
              </h2>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="cursor-pointer rounded-full p-1 text-text-muted hover:text-emerald"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error ? (
              <div className="rounded-xl border border-garnet/30 bg-garnet/10 px-3 py-2 text-xs font-medium text-garnet">
                {error}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                  Username *
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                  Role *
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                Password (min 8 chars) *
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="cursor-pointer rounded-full border border-border px-4 py-2 text-xs font-semibold text-text-muted hover:bg-sand"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="cursor-pointer rounded-full bg-garnet px-5 py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-50"
              >
                {saving ? "Creating…" : "Create User"}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      {/* Edit User Modal */}
      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-deep/70 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleUpdate}
            className="w-full max-w-md space-y-4 rounded-[26px] border border-border bg-ivory p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="m-0 text-lg font-extrabold text-emerald">
                Edit User — @{editing.username}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="cursor-pointer rounded-full p-1 text-text-muted hover:text-emerald"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {error ? (
              <div className="rounded-xl border border-garnet/30 bg-garnet/10 px-3 py-2 text-xs font-medium text-garnet">
                {error}
              </div>
            ) : null}

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                Full Name
              </label>
              <input
                type="text"
                required
                value={editFullName}
                onChange={(e) => setEditFullName(e.target.value)}
                className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={editMobile}
                  onChange={(e) => setEditMobile(e.target.value)}
                  className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                  Role
                </label>
                <select
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-emerald">
                New Password (leave blank to keep current)
              </label>
              <input
                type="password"
                minLength={8}
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-border-input bg-white px-3 py-2 text-sm text-emerald focus:border-gold focus:outline-none"
              />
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
                disabled={saving}
                className="cursor-pointer rounded-full bg-garnet px-5 py-2 text-xs font-semibold text-white hover:brightness-110 disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
