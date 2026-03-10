import { useMemo, useState } from 'react'
import { articles, educationCategories, hotQuestions } from '../data/mock'

export function EducationPage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('全部')

  const filteredArticles = useMemo(() => {
    return articles.filter((item) => {
      const matchCategory = activeCategory === '全部' || item.category === activeCategory
      const matchQuery =
        query.trim().length === 0 ||
        item.title.includes(query) ||
        item.excerpt.includes(query) ||
        item.category.includes(query)

      return matchCategory && matchQuery
    })
  }, [activeCategory, query])

  return (
    <div className="stack">
      <section className="panel">
        <input
          className="text-input"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索流感、登革热、家庭防护..."
          value={query}
        />
        <div className="chip-row top-gap">
          {['全部', ...educationCategories].map((item) => (
            <button
              key={item}
              className={`filter-chip ${activeCategory === item ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(item)}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="hero-card hero-card--blue">
        <p className="eyebrow">今日科普</p>
        <h2>{articles[0].title}</h2>
        <p className="hero-card__summary">{articles[0].excerpt}</p>
      </section>

      <section className="stack compact">
        {filteredArticles.map((item) => (
          <article key={item.id} className="article-card">
            <div className="panel__header">
              <span className="mini-tag">{item.category}</span>
              <span className="muted-text">{item.readTime}</span>
            </div>
            <strong>{item.title}</strong>
            <p>{item.excerpt}</p>
          </article>
        ))}
      </section>

      <section className="panel">
        <p className="section-kicker">热门问题</p>
        <div className="stack compact">
          {hotQuestions.map((item) => (
            <div key={item} className="faq-row">
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

