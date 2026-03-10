import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { alerts } from '../data/mock'
import type { AlertType, RiskLevel } from '../types'

const filters: Array<'全部' | RiskLevel | AlertType> = [
  '全部',
  'red',
  'amber',
  'blue',
  '呼吸道',
  '病媒传播',
  '天气环境',
]

const filterLabelMap: Record<typeof filters[number], string> = {
  全部: '全部',
  red: '高风险',
  amber: '关注中',
  blue: '常规',
  呼吸道: '呼吸道',
  病媒传播: '病媒传播',
  天气环境: '天气环境',
}

export function AlertsPage() {
  const [activeFilter, setActiveFilter] = useState<typeof filters[number]>('全部')
  const navigate = useNavigate()

  const visibleAlerts = useMemo(() => {
    if (activeFilter === '全部') {
      return alerts
    }

    return alerts.filter((item) => item.level === activeFilter || item.type === activeFilter)
  }, [activeFilter])

  return (
    <div className="stack">
      <section className="panel">
        <div className="chip-row">
          {filters.map((item) => (
            <button
              key={item}
              className={`filter-chip ${activeFilter === item ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(item)}
              type="button"
            >
              {filterLabelMap[item]}
            </button>
          ))}
        </div>
      </section>

      <section className="stack compact">
        {visibleAlerts.map((item) => (
          <button
            key={item.id}
            className="alert-card"
            onClick={() => navigate(`/alerts/${item.id}`)}
            type="button"
          >
            <div className="alert-card__meta">
              <span className={`risk-badge risk-badge--${item.level}`}>{item.window}</span>
              <span className="muted-text">{item.community}</span>
            </div>
            <strong>{item.title}</strong>
            <p>{item.summary}</p>
            <div className="tag-row">
              {item.affectedGroups.map((group) => (
                <span key={group} className="mini-tag">
                  {group}
                </span>
              ))}
            </div>
          </button>
        ))}
      </section>
    </div>
  )
}

