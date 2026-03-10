import { useState, type FormEvent } from 'react'
import { consultationPrompts } from '../data/mock'
import { useDemoState } from '../state/DemoState'

export function ConsultationPage() {
  const [draft, setDraft] = useState('')
  const { messages, pushUserMessage } = useDemoState()

  const submit = (event: FormEvent) => {
    event.preventDefault()

    if (!draft.trim()) {
      return
    }

    pushUserMessage(draft.trim())
    setDraft('')
  }

  return (
    <div className="stack">
      <section className="chat-panel">
        {messages.map((message) => (
          <article
            key={message.id}
            className={`chat-bubble ${message.role === 'assistant' ? 'is-assistant' : 'is-user'}`}
          >
            {message.content}
          </article>
        ))}
      </section>

      <section className="panel">
        <p className="section-kicker">常见问题快捷入口</p>
        <div className="chip-row">
          {consultationPrompts.map((prompt) => (
            <button
              key={prompt}
              className="filter-chip"
              onClick={() => pushUserMessage(prompt)}
              type="button"
            >
              {prompt}
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <form className="stack compact" onSubmit={submit}>
          <textarea
            className="text-input text-input--textarea"
            onChange={(event) => setDraft(event.target.value)}
            placeholder="输入你的症状、担心的问题或家庭成员情况..."
            rows={4}
            value={draft}
          />
          <button className="primary-button" type="submit">
            发送咨询
          </button>
        </form>
      </section>

      <section className="panel">
        <p className="section-kicker">人工复核</p>
        <p className="muted-copy">如果出现持续高热、皮疹、精神差或呼吸困难，建议转社区医生或尽快线下就医。</p>
      </section>
    </div>
  )
}
