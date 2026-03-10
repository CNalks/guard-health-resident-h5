import { ShieldAlert } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { alerts } from '../data/mock'

export function AlertDetailPage() {
  const navigate = useNavigate()
  const { alertId } = useParams()
  const alert = alerts.find((item) => item.id === alertId) ?? alerts[0]

  return (
    <div className="stack">
      <section className={`hero-card hero-card--${alert.level}`}>
        <div className="hero-card__top">
          <div>
            <p className="eyebrow">风险说明</p>
            <h2>{alert.title}</h2>
          </div>
          <ShieldAlert size={18} />
        </div>
        <p className="hero-card__summary">{alert.summary}</p>
        <div className="tag-row">
          <span className={`risk-badge risk-badge--${alert.level}`}>{alert.type}</span>
          <span className="mini-tag">{alert.community}</span>
          <span className="mini-tag">{alert.window}</span>
        </div>
      </section>

      <section className="panel">
        <p className="section-kicker">影响人群</p>
        <div className="tag-row">
          {alert.affectedGroups.map((group) => (
            <span key={group} className="mini-tag">
              {group}
            </span>
          ))}
        </div>
      </section>

      <section className="panel">
        <p className="section-kicker">建议行动</p>
        <div className="stack compact">
          {alert.actions.map((item) => (
            <div key={item} className="advice-row">
              <div className="advice-row__dot" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <p className="section-kicker">下一步服务</p>
        <div className="stack compact">
          <button className="primary-button" onClick={() => navigate('/assessment')} type="button">
            去做症状自评
          </button>
          <button className="secondary-button" onClick={() => navigate('/report')} type="button">
            去做环境上报
          </button>
        </div>
      </section>
    </div>
  )
}

