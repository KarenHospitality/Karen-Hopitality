"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

export interface AdminUser {
  userId: string;
  fullName: string;
  username: string;
  email: string;
  role: string;
  mobileNumber?: string;
}

const AdminUserContext = createContext<AdminUser | null>(null);

export function useAdminUser(): AdminUser | null {
  return useContext(AdminUserContext);
}

function NavLink({
  href,
  active,
  icon: Icon,
  onClick,
  children,
}: {
  href: string;
  active: boolean;
  icon: LucideIcon;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium no-underline transition-all ${
        active
          ? "bg-emerald font-semibold text-ivory shadow-md ring-1 ring-gold/30"
          : "text-pearl/80 hover:bg-emerald/40 hover:text-ivory"
      }`}
    >
      <Icon
        className={`h-4 w-4 shrink-0 ${active ? "text-gold" : "text-gold/70"}`}
      />
      <span>{children}</span>
    </Link>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) return;

    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
        } else {
          router.push("/admin/login");
        }
      })
      .catch(() => {
        router.push("/admin/login");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [router, isLoginPage]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-ivory text-emerald">
        <div className="h-8 w-8 animate-spin rounded-full border-3 border-emerald border-t-transparent" />
        <span className="text-sm font-semibold text-ink">
          Verifying Karen Hospitality Admin Session…
        </span>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink md:flex-row">
      {/* Mobile Top Navbar */}
      <div className="flex items-center justify-between border-b border-gold/25 bg-emerald-deep px-4 py-3.5 text-ivory md:hidden">
        <Link href="/admin" className="flex items-center">
          <Image
            src="/brand/logo-gold.png"
            alt="Karen Hospitality"
            width={180}
            height={25}
            className="h-7 w-auto"
          />
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="cursor-pointer rounded-lg p-2 text-pearl hover:text-gold"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? "flex" : "hidden"
        } w-full shrink-0 flex-col border-r border-gold/20 bg-emerald-deep text-ivory shadow-xl md:sticky md:top-0 md:flex md:h-screen md:w-72`}
      >
        <div className="hidden shrink-0 flex-col gap-1.5 border-b border-gold/20 px-6 pt-6 pb-5 md:flex">
          <Link href="/admin" className="flex items-center">
            <Image
              src="/brand/logo-gold.png"
              alt="Karen Hospitality"
              width={210}
              height={29}
              className="h-8 w-auto"
            />
          </Link>
          <p className="m-0 pt-1 text-[10px] font-bold tracking-[0.2em] uppercase text-gold">
            CMS Admin Console
          </p>
        </div>

        <nav
          aria-label="Admin navigation"
          className="min-h-0 flex-1 space-y-6 overflow-y-auto px-4 py-6"
        >
          <div className="space-y-1.5">
            <p className="m-0 px-4 text-[10px] font-bold tracking-widest uppercase text-muted-on-dark/70">
              Overview
            </p>
            <NavLink
              href="/admin"
              active={pathname === "/admin"}
              icon={LayoutDashboard}
              onClick={() => setMobileMenuOpen(false)}
            >
              Dashboard
            </NavLink>
          </div>

          <div className="space-y-1.5">
            <p className="m-0 px-4 text-[10px] font-bold tracking-widest uppercase text-muted-on-dark/70">
              CRM &amp; Media
            </p>
            <NavLink
              href="/admin/leads"
              active={pathname.startsWith("/admin/leads")}
              icon={Inbox}
              onClick={() => setMobileMenuOpen(false)}
            >
              Leads Management
            </NavLink>
            <NavLink
              href="/admin/media"
              active={pathname.startsWith("/admin/media")}
              icon={ImageIcon}
              onClick={() => setMobileMenuOpen(false)}
            >
              Gallery Management
            </NavLink>
          </div>

          <div className="space-y-1.5">
            <p className="m-0 px-4 text-[10px] font-bold tracking-widest uppercase text-muted-on-dark/70">
              Access Control
            </p>
            <NavLink
              href="/admin/users"
              active={pathname.startsWith("/admin/users")}
              icon={Users}
              onClick={() => setMobileMenuOpen(false)}
            >
              User Management
            </NavLink>
          </div>

          <div className="space-y-1.5 border-t border-gold/15 pt-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3.5 rounded-xl px-4 py-2.5 text-sm font-medium text-pearl/80 no-underline transition-colors hover:bg-emerald/40 hover:text-gold"
            >
              <ExternalLink className="h-4 w-4 shrink-0 text-gold/70" />
              <span>View Public Website</span>
            </Link>
          </div>
        </nav>

        {/* User footer */}
        <div className="shrink-0 space-y-3 border-t border-gold/20 p-4">
          {user ? (
            <div className="rounded-2xl border border-gold/20 bg-emerald/60 p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-gold">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{user.role}</span>
              </div>
              <p className="m-0 mt-1 truncate text-sm font-semibold text-ivory">
                {user.fullName}
              </p>
              <p className="m-0 truncate text-xs text-pearl/75">{user.email}</p>
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-gold/40 bg-transparent px-4 py-2.5 text-xs font-semibold text-ivory transition-colors hover:bg-garnet hover:border-garnet"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        <AdminUserContext.Provider value={user}>
          <div className="mx-auto max-w-[1200px]">{children}</div>
        </AdminUserContext.Provider>
      </main>
    </div>
  );
}
