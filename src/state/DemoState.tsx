import {
  createContext,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import { initialChat, progressItems, reportTimelineTemplate } from '../data/mock'
import type { ChatMessage, ReportTimelineItem, ServiceProgressItem } from '../types'

interface Preferences {
  wechat: boolean
  voice: boolean
  digest: boolean
}

interface DemoStateValue {
  progress: ServiceProgressItem[]
  timeline: ReportTimelineItem[]
  messages: ChatMessage[]
  preferences: Preferences
  pushUserMessage: (content: string) => void
  saveReport: (category: string, detail: string) => void
  togglePreference: (key: keyof Preferences) => void
}

const DemoStateContext = createContext<DemoStateValue | null>(null)

function buildReply(content: string) {
  if (content.includes('老人')) {
    return '如果家里有老人，优先关注发热、咳嗽加重和精神状态变化。当前可先减少外出、佩戴口罩，必要时转社区医生进一步判断。'
  }

  if (content.includes('蚊')) {
    return '如果只是局部红肿，可先观察并做好防蚊；若伴随高热、皮疹或持续头痛，建议尽快就医，同时把周边积水点做环境上报。'
  }

  if (content.includes('孩子') || content.includes('发热')) {
    return '儿童发热先关注精神状态、饮水和体温变化。如果持续高热、精神差或伴随气促，请尽快线下就诊；若症状轻，可先做症状自评。'
  }

  return '根据你描述的情况，当前更适合先做基础观察并继续咨询。如果出现持续高热、皮疹、呼吸困难等情况，建议尽快线下就医。'
}

export function DemoStateProvider({ children }: PropsWithChildren) {
  const [progress, setProgress] = useState(progressItems)
  const [timeline, setTimeline] = useState(reportTimelineTemplate)
  const [messages, setMessages] = useState(initialChat)
  const [preferences, setPreferences] = useState<Preferences>({
    wechat: true,
    voice: true,
    digest: false,
  })

  const value = useMemo<DemoStateValue>(
    () => ({
      progress,
      timeline,
      messages,
      preferences,
      pushUserMessage: (content) => {
        setMessages((current) => [
          ...current,
          { id: `u-${Date.now()}`, role: 'user', content },
          { id: `a-${Date.now()}`, role: 'assistant', content: buildReply(content) },
        ])
      },
      saveReport: (category, detail) => {
        setProgress((current) => [
          {
            id: `r-${Date.now()}`,
            title: `${category}上报`,
            status: '已受理',
            stamp: '刚刚',
          },
          ...current,
        ])

        setTimeline(
          reportTimelineTemplate.map((item, index) => {
            if (index === 0) {
              return {
                ...item,
                detail: `${detail} 已提交，系统已自动附加模拟定位信息。`,
                complete: true,
                stamp: '刚刚',
              }
            }

            if (index === 1) {
              return { ...item, complete: true, stamp: '预计 10 分钟内' }
            }

            return item
          }),
        )
      },
      togglePreference: (key) => {
        setPreferences((current) => ({ ...current, [key]: !current[key] }))
      },
    }),
    [messages, preferences, progress, timeline],
  )

  return <DemoStateContext.Provider value={value}>{children}</DemoStateContext.Provider>
}

export function useDemoState() {
  const value = useContext(DemoStateContext)

  if (!value) {
    throw new Error('useDemoState must be used within DemoStateProvider')
  }

  return value
}

