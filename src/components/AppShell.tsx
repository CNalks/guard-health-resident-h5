import { ChevronLeft, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { TabBar } from './TabBar'

interface AppShellProps {
  title: string
  subtitle?: string
  showBack?: boolean
  children: React.ReactNode
}

export function AppShell({ title, subtitle, showBack, children }: AppShellProps) {
  const navigate = useNavigate()

  return (
    <div className="shell">
      <div className="shell__backdrop" />
      <div className="shell__device">
        <header className="topbar">
          <div className="topbar__left">
            {showBack ? (
              <button className="icon-button" onClick={() => navigate(-1)} type="button">
                <ChevronLeft size={18} />
              </button>
            ) : (
              <div className="brand-mark">
                <ShieldCheck size={18} />
              </div>
            )}
            <div>
              <p className="topbar__eyebrow">智慧近邻内嵌演示</p>
              <h1>{title}</h1>
            </div>
          </div>
          <span className="status-pill">守护健康</span>
        </header>

        {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}

        <main className="page-body">{children}</main>
        <TabBar />
      </div>
    </div>
  )
}

