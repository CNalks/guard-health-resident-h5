import { PhoneCall } from 'lucide-react'
import { facilities } from '../data/mock'

export function NavigationPage() {
  return (
    <div className="stack">
      {facilities.map((item) => (
        <section key={item.id} className="panel">
          <div className="panel__header">
            <div>
              <h3>{item.name}</h3>
              <p className="muted-copy">
                {item.distance} · {item.hours}
              </p>
            </div>
            <span className="mini-tag">可达</span>
          </div>
          <div className="tag-row">
            {item.tags.map((tag) => (
              <span key={tag} className="mini-tag">
                {tag}
              </span>
            ))}
          </div>
          <button className="ghost-button" type="button">
            <PhoneCall size={16} />
            查看咨询电话
          </button>
        </section>
      ))}
    </div>
  )
}

