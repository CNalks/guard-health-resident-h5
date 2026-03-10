export type RiskLevel = 'red' | 'amber' | 'blue'

export type AlertType = '呼吸道' | '病媒传播' | '天气环境'

export interface AlertItem {
  id: string
  title: string
  summary: string
  type: AlertType
  level: RiskLevel
  community: string
  affectedGroups: string[]
  actions: string[]
  window: string
}

export interface CommunityUpdate {
  id: string
  title: string
  detail: string
  stamp: string
}

export interface ServiceProgressItem {
  id: string
  title: string
  status: string
  stamp: string
}

export interface Facility {
  id: string
  name: string
  distance: string
  tags: string[]
  hours: string
}

export interface Article {
  id: string
  title: string
  category: string
  readTime: string
  excerpt: string
}

export interface ReportTimelineItem {
  label: string
  detail: string
  stamp: string
  complete: boolean
}

export interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  content: string
}

export interface AssessmentOption {
  label: string
  score: number
}

export interface AssessmentQuestion {
  id: string
  question: string
  hint: string
  options: AssessmentOption[]
}

