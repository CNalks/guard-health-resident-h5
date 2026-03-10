import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { assessmentQuestions } from '../data/mock'

function buildResult(score: number) {
  if (score >= 9) {
    return {
      label: '高风险提醒',
      tone: 'red',
      summary: '建议尽快线下就医或联系社区医生，避免继续暴露在高风险环境中。',
    }
  }

  if (score >= 5) {
    return {
      label: '中风险提醒',
      tone: 'amber',
      summary: '建议减少外出、持续观察，并优先使用健康咨询确认下一步。',
    }
  }

  return {
    label: '低风险提醒',
    tone: 'blue',
    summary: '当前更适合先做居家观察，保持卫生习惯并关注症状变化。',
  }
}

export function SymptomAssessmentPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const current = assessmentQuestions[step]
  const finished = step >= assessmentQuestions.length
  const score = useMemo(
    () => Object.values(answers).reduce((sum, value) => sum + value, 0),
    [answers],
  )
  const result = buildResult(score)

  const choose = (value: number) => {
    setAnswers((currentAnswers) => ({ ...currentAnswers, [current.id]: value }))
    setStep((currentStep) => currentStep + 1)
  }

  return (
    <div className="stack">
      {!finished ? (
        <>
          <section className="panel">
            <div className="progress-line">
              <div className="progress-line__fill" style={{ width: `${(step / assessmentQuestions.length) * 100}%` }} />
            </div>
            <p className="section-kicker">
              第 {step + 1} / {assessmentQuestions.length} 步
            </p>
            <h3>{current.question}</h3>
            <p className="muted-copy">{current.hint}</p>
          </section>

          <section className="stack compact">
            {current.options.map((option) => (
              <button
                key={option.label}
                className="select-card"
                onClick={() => choose(option.score)}
                type="button"
              >
                <strong>{option.label}</strong>
              </button>
            ))}
          </section>
        </>
      ) : (
        <>
          <section className={`hero-card hero-card--${result.tone}`}>
            <p className="eyebrow">自评结果</p>
            <h2>{result.label}</h2>
            <p className="hero-card__summary">{result.summary}</p>
            <div className="meter-grid">
              <div className="meter-card">
                <span>综合评分</span>
                <strong>{score}</strong>
                <small>依据症状、暴露风险与重点人群标签生成</small>
              </div>
            </div>
          </section>
          <section className="panel">
            <p className="section-kicker">推荐行动</p>
            <div className="stack compact">
              <button className="primary-button" onClick={() => navigate('/consultation')} type="button">
                去做健康咨询
              </button>
              <button className="secondary-button" onClick={() => navigate('/navigation')} type="button">
                查看就医导航
              </button>
              <button className="ghost-button" onClick={() => navigate('/')} type="button">
                返回首页继续查看提醒
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
