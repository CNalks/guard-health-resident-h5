import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDemoState } from '../state/DemoState'

const categories = ['积水', '垃圾堆放', '蚊虫孳生', '其他']

export function ReportPage() {
  const navigate = useNavigate()
  const { saveReport } = useDemoState()
  const [category, setCategory] = useState(categories[0])
  const [detail, setDetail] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()

    if (!detail.trim()) {
      return
    }

    saveReport(category, detail.trim())
    navigate('/report/progress')
  }

  return (
    <div className="stack">
      <section className="panel">
        <p className="section-kicker">模拟上传</p>
        <div className="upload-placeholder">
          <strong>点击拍照上传</strong>
          <p>演示阶段仅展示前端交互，正式版可接入相机与定位。</p>
        </div>
      </section>

      <section className="panel">
        <p className="section-kicker">定位信息</p>
        <div className="location-chip">自动定位到：滨海社区·东门花坛附近</div>
      </section>

      <section className="panel">
        <form className="stack compact" onSubmit={submit}>
          <label className="field">
            <span>问题类型</span>
            <select className="text-input" onChange={(event) => setCategory(event.target.value)} value={category}>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>情况说明</span>
            <textarea
              className="text-input text-input--textarea"
              onChange={(event) => setDetail(event.target.value)}
              placeholder="例如：小区东门花坛旁连续两天有积水，晚上蚊虫很多。"
              rows={5}
              value={detail}
            />
          </label>
          <button className="primary-button" type="submit">
            提交上报
          </button>
        </form>
      </section>
    </div>
  )
}
