import { useState } from 'react'
import { alerts } from '../data/mock'
import { useDemoState } from '../state/DemoState'

const familyTags = ['老人', '儿童', '孕产妇', '慢病家属']

export function ProfilePage() {
  const { preferences, progress, messages, togglePreference } = useDemoState()
  const [feedback, setFeedback] = useState<'满意' | '一般' | '待改进'>('满意')

  return (
    <div className="stack">
      <section className="hero-card">
        <p className="eyebrow">家庭关注标签</p>
        <h2>把提醒调成适合家人的方式</h2>
        <div className="tag-row">
          {familyTags.map((item) => (
            <span key={item} className="mini-tag">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="panel">
        <p className="section-kicker">消息偏好</p>
        <div className="stack compact">
          <button className="toggle-row" onClick={() => togglePreference('wechat')} type="button">
            <span>微信提醒</span>
            <strong>{preferences.wechat ? '开启' : '关闭'}</strong>
          </button>
          <button className="toggle-row" onClick={() => togglePreference('voice')} type="button">
            <span>语音播报</span>
            <strong>{preferences.voice ? '开启' : '关闭'}</strong>
          </button>
          <button className="toggle-row" onClick={() => togglePreference('digest')} type="button">
            <span>每日摘要</span>
            <strong>{preferences.digest ? '开启' : '关闭'}</strong>
          </button>
        </div>
      </section>

      <section className="panel">
        <p className="section-kicker">我的记录</p>
        <div className="record-grid">
          <div className="record-card">
            <strong>{alerts.length}</strong>
            <span>我的提醒</span>
          </div>
          <div className="record-card">
            <strong>{progress.length}</strong>
            <span>我的上报</span>
          </div>
          <div className="record-card">
            <strong>{messages.filter((item) => item.role === 'user').length}</strong>
            <span>我的咨询</span>
          </div>
        </div>
      </section>

      <section className="panel">
        <p className="section-kicker">满意度反馈</p>
        <div className="chip-row">
          {['满意', '一般', '待改进'].map((item) => (
            <button
              key={item}
              className={`filter-chip ${feedback === item ? 'is-active' : ''}`}
              onClick={() => setFeedback(item as typeof feedback)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
        <p className="muted-copy top-gap">当前反馈：{feedback}。正式接入后会同步给社区服务团队。</p>
      </section>
    </div>
  )
}

