import { useDemoState } from '../state/DemoState'

export function ReportProgressPage() {
  const { timeline } = useDemoState()

  return (
    <div className="stack">
      <section className="panel">
        <p className="section-kicker">进度时间线</p>
        <div className="timeline-preview">
          {timeline.map((item) => (
            <article key={item.label} className="timeline-preview__item">
              <div className={`timeline-preview__dot ${item.complete ? 'is-complete' : ''}`} />
              <div>
                <strong>{item.label}</strong>
                <p>{item.detail}</p>
                <small>{item.stamp}</small>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

