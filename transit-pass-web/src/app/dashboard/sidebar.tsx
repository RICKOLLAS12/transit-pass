'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, LayoutDashboard, FileText, PackageSearch, Users, BookOpen, LogOut, KeyRound, Tag } from 'lucide-react';
import { logoutAction } from './actions';

const NAV_COMMON = [
  { href: '/dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
  { href: '/dashboard/declarations', label: 'Déclarations', icon: FileText },
  { href: '/dashboard/parcel-receptions', label: 'Réceptions', icon: PackageSearch },
];

const NAV_ADMIN = [
  { href: '/dashboard/users', label: 'Utilisateurs', icon: Users },
  { href: '/dashboard/tax-rules', label: 'Règles de taxe', icon: BookOpen },
  { href: '/dashboard/categories', label: 'Catégories', icon: Tag },
  { href: '/dashboard/roles', label: 'Rôles & Permissions', icon: KeyRound },
];

interface SidebarProps {
  readonly user: { readonly fullName: string; readonly role: string; readonly channel: string | null };
}

export function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname();
  const isAdmin = user.role === 'ADMIN' || user.role === 'SUPER_ADMIN';

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-100 flex flex-col">
      <div className="px-6 py-5 border-b border-slate-100">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-slate-900 tracking-tight">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          TransitPass
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {isAdmin && (
          <p className="px-3 pb-1 text-xs font-semibold text-slate-400 uppercase tracking-widest">Navigation</p>
        )}
        {NAV_COMMON.map(({ href, label, icon: Icon }) => {
          const active = href === '/dashboard' ? pathname === href : pathname.startsWith(href);
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}

        {isAdmin && (
          <>
            <p className="px-3 pt-4 pb-1 text-xs font-semibold text-slate-400 uppercase tracking-widest">Administration</p>
            {NAV_ADMIN.map(({ href, label, icon: Icon }) => {
              const active = pathname.startsWith(href);
              return (
                <Link key={href} href={href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {label}
                </Link>
              );
            })}
          </>
        )}
      </nav>

      <div className="px-4 py-4 border-t border-slate-100">
        <div className="mb-3 px-2">
          <p className="text-sm font-semibold text-slate-900 truncate">{user.fullName}</p>
          <p className="text-xs text-slate-500 truncate">
            {user.role}{user.channel ? ` · ${user.channel}` : ''}
          </p>
        </div>
        <form action={logoutAction}>
          <button type="submit"
            className="w-full flex items-center gap-2 px-3 py-2 rounded text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </form>
      </div>
    </aside>
  );
}
