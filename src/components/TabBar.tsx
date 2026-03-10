import {
  BellRing,
  BookHeart,
  House,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

const tabs = [
  { path: '/', label: '首页', icon: House },
  { path: '/alerts', label: '提醒', icon: BellRing },
  { path: '/services', label: '服务', icon: Sparkles },
  { path: '/education', label: '科普', icon: BookHeart },
  { path: '/profile', label: '我的', icon: UserRound },
]

export function TabBar() {
  const location = useLocation()
  const navigate = useNavigate()
  const currentPath = location.pathname === '/' ? '/' : `/${location.pathname.split('/')[1]}`

  return (
    <nav className="tabbar">
      {tabs.map((item) => {
        const Icon = item.icon
        const active = currentPath === item.path

        return (
          <button
            key={item.path}
            className={`tabbar__item ${active ? 'is-active' : ''}`}
            onClick={() => navigate(item.path)}
            type="button"
          >
            <Icon size={18} strokeWidth={active ? 2.4 : 2} />
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

