import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  UserRound,
  FolderOpen,
  Palette,
  Settings as SettingsIcon,
  FileText,
} from 'lucide-react'
import { PageErrorBoundary } from './PageErrorBoundary'
import { StorageHealthBanner } from './StorageHealthBanner'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/resumes', label: 'Saved Resumes', icon: FolderOpen },
  { to: '/templates', label: 'Templates', icon: Palette },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
]

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-app-border bg-app-surface px-4 py-6 md:flex">
        <div className="mb-8 flex items-center gap-2 px-2">
          <FileText className="text-app-accent" size={22} />
          <span className="text-lg font-semibold tracking-tight text-app-ink">
            Resume Studio
          </span>
        </div>
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              title={label}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-app-accent-soft text-app-accent'
                    : 'text-app-ink-muted hover:bg-app-surface-subtle hover:text-app-ink'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <StorageHealthBanner />
        <header className="flex items-center justify-between border-b border-app-border bg-app-surface px-4 py-3 md:hidden">
          <div className="flex items-center gap-2">
            <FileText className="text-app-accent" size={20} />
            <span className="font-semibold text-app-ink">Resume Studio</span>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
          <PageErrorBoundary>
            <Outlet />
          </PageErrorBoundary>
        </main>

        <nav className="flex items-center justify-around border-t border-app-border bg-app-surface py-2 md:hidden">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              title={label}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] font-medium ${
                  isActive ? 'text-app-accent' : 'text-app-ink-muted'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
