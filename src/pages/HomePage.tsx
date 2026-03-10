import {
  ArrowRight,
  ChevronRight,
  HeartPulse,
  MapPinned,
  MessagesSquare,
  Shield,
  Sparkles,
  Stethoscope,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { alerts, headlineStats, progressItems, updates } from '../data/mock'
import { useDemoState } from '../state/DemoState'

const quickActions = [
  { title: '症状自评', caption: '3 分钟判断', icon: HeartPulse, path: '/assessment' },
  { title: '健康咨询', caption: '先问再决定', icon: MessagesSquare, path: '/consultation' },
  { title: '环境上报', caption: '发现即上报', icon: Sparkles, path: '/report' },
  { title: '就医导航', caption: '附近可达点位', icon: Stethoscope, path: '/navigation' },
]

export function HomePage() {
  const navigate = useNavigate()
  const { progress } = useDemoState()

  return (
    <div className="stack">
      <section className="hero-card">
        <div className="hero-card__top">
          <div>
            <p className="eyebrow">今日健康守护卡</p>
            <h2>{headlineStats.community}</h2>
          </div>
          <span className="risk-badge risk-badge--amber">{headlineStats.levelLabel}</span>
        </div>
        <p className="hero-card__summary">{headlineStats.riskText}</p>
        <div className="meter-grid">
          <div className="meter-card">
            <span>戴口罩指数</span>
            <strong>{headlineStats.maskIndex}</strong>
            <small>公共交通与商超场景建议佩戴</small>
          </div>
          <div className="meter-card">
            <span>防蚊叮咬指数</span>
            <strong>{headlineStats.mosquitoIndex}</strong>
            <small>降雨后 24 小时需重点巡查积水</small>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <div>
            <p className="section-kicker">快捷服务</p>
            <h3>今天你可以先做这些</h3>
          </div>
        </div>
        <div className="action-grid">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.path}
                className="action-card"
                onClick={() => navigate(action.path)}
                type="button"
              >
                <div className="action-card__icon">
                  <Icon size={18} />
                </div>
                <strong>{action.title}</strong>
                <span>{action.caption}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <div>
            <p className="section-kicker">重点提醒</p>
            <h3>和你相关的风险摘要</h3>
          </div>
          <button className="text-link" onClick={() => navigate('/alerts')} type="button">
            全部提醒
            <ArrowRight size={14} />
          </button>
        </div>
        <div className="stack compact">
          {alerts.slice(0, 2).map((item) => (
            <button
              key={item.id}
              className="list-card"
              onClick={() => navigate(`/alerts/${item.id}`)}
              type="button"
            >
              <div className="list-card__head">
                <span className={`risk-badge risk-badge--${item.level}`}>{item.type}</span>
                <ChevronRight size={16} />
              </div>
              <strong>{item.title}</strong>
              <p>{item.summary}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <div>
            <p className="section-kicker">社区动态</p>
            <h3>最近的处置和服务进展</h3>
          </div>
        </div>
        <div className="timeline-preview">
          {updates.map((item) => (
            <article key={item.id} className="timeline-preview__item">
              <div className="timeline-preview__dot" />
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
                <small>{item.stamp}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel accent-panel">
        <div className="panel__header">
          <div>
            <p className="section-kicker">我的服务进度</p>
            <h3>最近一次互动回执</h3>
          </div>
          <Shield size={18} />
        </div>
        <div className="stack compact">
          {(progress.length ? progress : progressItems).slice(0, 2).map((item) => (
            <div key={item.id} className="progress-chip">
              <div>
                <strong>{item.title}</strong>
                <p>{item.stamp}</p>
              </div>
              <span>{item.status}</span>
            </div>
          ))}
        </div>
        <button className="ghost-button" onClick={() => navigate('/report/progress')} type="button">
          <MapPinned size={16} />
          查看完整进度
        </button>
      </section>
    </div>
  )
}

