import { ArrowRight, MapPinned, MessageSquareHeart, NotebookPen, ShieldPlus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const cards = [
  {
    title: '症状自评',
    description: '5 步完成初步判断，得到低中高风险建议。',
    icon: ShieldPlus,
    path: '/assessment',
  },
  {
    title: '健康咨询',
    description: '先问清楚，再决定要不要线下就诊。',
    icon: MessageSquareHeart,
    path: '/consultation',
  },
  {
    title: '环境上报',
    description: '发现积水、垃圾堆放或蚊虫孳生地，马上提交。',
    icon: NotebookPen,
    path: '/report',
  },
  {
    title: '就医导航',
    description: '查看社区卫生服务中心、发热门诊与可达信息。',
    icon: MapPinned,
    path: '/navigation',
  },
]

export function ServicesPage() {
  const navigate = useNavigate()

  return (
    <div className="stack">
      {cards.map((item) => {
        const Icon = item.icon

        return (
          <button
            key={item.path}
            className="service-panel"
            onClick={() => navigate(item.path)}
            type="button"
          >
            <div className="service-panel__icon">
              <Icon size={18} />
            </div>
            <div className="service-panel__content">
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </div>
            <ArrowRight size={16} />
          </button>
        )
      })}
    </div>
  )
}

