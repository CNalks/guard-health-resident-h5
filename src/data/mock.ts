import type {
  AlertItem,
  Article,
  AssessmentQuestion,
  ChatMessage,
  CommunityUpdate,
  Facility,
  ReportTimelineItem,
  ServiceProgressItem,
} from '../types'

export const headlineStats = {
  community: '思明区·滨海社区',
  levelLabel: '中高关注',
  riskText: '近 72 小时流感样病例略有抬头，蚊媒风险同步上升。',
  maskIndex: 76,
  mosquitoIndex: 64,
}

export const alerts: AlertItem[] = [
  {
    id: 'a1',
    title: '周边学校流感活跃，建议上学途中加强防护',
    summary: '本周社区周边 2 公里范围内流感样病例增多，儿童与陪护家长需重点关注。',
    type: '呼吸道',
    level: 'amber',
    community: '滨海社区',
    affectedGroups: ['儿童', '老年人', '通勤人群'],
    actions: ['在人群密集空间佩戴口罩', '回家后及时洗手通风', '出现发热咽痛时先做症状自评'],
    window: '未来 3-5 天',
  },
  {
    id: 'a2',
    title: '强降雨后积水点增多，防蚊叮咬指数上调',
    summary: '最近连续降雨，部分小区花坛和地下坡道出现积水，蚊虫孳生风险上升。',
    type: '病媒传播',
    level: 'red',
    community: '莲前街道',
    affectedGroups: ['老人', '儿童', '夜间外出居民'],
    actions: ['清理阳台与花盆积水', '外出尽量穿浅色长袖', '发现积水点请立即环境上报'],
    window: '未来 7 天',
  },
  {
    id: 'a3',
    title: '闷热天气将持续，室内通风提醒已开启',
    summary: '高湿高温天气不利于呼吸道不适人群，建议减少密闭空间聚集时间。',
    type: '天气环境',
    level: 'blue',
    community: '筼筜街道',
    affectedGroups: ['慢病人群', '孕产妇'],
    actions: ['每天至少开窗通风 2 次', '注意补水和规律作息', '身体不适时优先线上咨询'],
    window: '未来 48 小时',
  },
]

export const updates: CommunityUpdate[] = [
  {
    id: 'u1',
    title: '社区已完成 3 处积水点清理',
    detail: '网格员今日上午完成小区中庭、停车场坡道和垃圾分类点周边积水清理。',
    stamp: '今天 10:20',
  },
  {
    id: 'u2',
    title: '本周居民问答热点更新',
    detail: '近期咨询集中在“流感发热是否需要立即就医”和“儿童防蚊注意事项”。',
    stamp: '今天 08:45',
  },
  {
    id: 'u3',
    title: '智慧近邻内测入口即将开放',
    detail: '当前演示版已可体验居民提醒、咨询与上报流程，后续将接入统一平台。',
    stamp: '昨天 16:10',
  },
]

export const progressItems: ServiceProgressItem[] = [
  {
    id: 'p1',
    title: '花坛积水点上报',
    status: '处理中',
    stamp: '今天 11:15',
  },
  {
    id: 'p2',
    title: '流感防护咨询',
    status: '已回复',
    stamp: '昨天 18:40',
  },
]

export const facilities: Facility[] = [
  {
    id: 'f1',
    name: '滨海社区卫生服务中心',
    distance: '850m',
    tags: ['全科', '发热筛查'],
    hours: '08:00-20:00',
  },
  {
    id: 'f2',
    name: '思明区发热门诊协作点',
    distance: '2.3km',
    tags: ['发热门诊', '夜间可达'],
    hours: '24 小时',
  },
  {
    id: 'f3',
    name: '妇幼健康咨询门诊',
    distance: '1.6km',
    tags: ['儿童', '孕产妇'],
    hours: '08:30-17:30',
  },
]

export const educationCategories = ['流感', '登革热', '诺如', '手足口', '家庭防护']

export const articles: Article[] = [
  {
    id: 'e1',
    title: '降雨后 24 小时，家里这 5 个地方最容易积水',
    category: '登革热',
    readTime: '4 分钟',
    excerpt: '从空调外机托盘到阳台地漏，逐项排查能显著降低蚊虫孳生机会。',
  },
  {
    id: 'e2',
    title: '孩子发热先别慌，先看这份居家观察清单',
    category: '流感',
    readTime: '6 分钟',
    excerpt: '什么情况可以先观察，什么情况需要尽快就医，这里一次说清。',
  },
  {
    id: 'e3',
    title: '家里有人呕吐腹泻，如何减少家人交叉感染',
    category: '诺如',
    readTime: '5 分钟',
    excerpt: '做好清洁、分餐和消毒，比单纯吃药更关键。',
  },
]

export const hotQuestions = [
  '孩子咳嗽但不发烧，需要去医院吗？',
  '社区提醒说蚊媒风险升高，我现在该做什么？',
  '老年人更适合接收语音提醒吗？',
]

export const consultationPrompts = [
  '最近流感高发，我要怎么保护家里老人？',
  '被蚊子叮了很多包，需要马上就医吗？',
  '家里孩子发热 38.2℃，先观察还是就诊？',
]

export const initialChat: ChatMessage[] = [
  {
    id: 'm1',
    role: 'assistant',
    content: '你好，这里是守护健康居民助手。我可以帮你做基础防护建议、症状判断前置问答，复杂情况可转社区医生。',
  },
]

export const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: 'q1',
    question: '近 48 小时是否出现发热或明显寒战？',
    hint: '如果已测量体温，可按最接近情况选择。',
    options: [
      { label: '没有', score: 0 },
      { label: '低热或偶尔发冷', score: 1 },
      { label: '持续发热或反复发冷', score: 3 },
    ],
  },
  {
    id: 'q2',
    question: '是否伴随咽痛、咳嗽、鼻塞等呼吸道症状？',
    hint: '可选择最接近的程度。',
    options: [
      { label: '基本没有', score: 0 },
      { label: '轻度不适', score: 1 },
      { label: '明显影响日常活动', score: 2 },
    ],
  },
  {
    id: 'q3',
    question: '最近 7 天是否被蚊虫频繁叮咬，或接触积水环境？',
    hint: '如果小区近期有积水提醒，请如实选择。',
    options: [
      { label: '没有明显接触', score: 0 },
      { label: '偶尔有', score: 1 },
      { label: '频繁接触或家周边积水明显', score: 2 },
    ],
  },
  {
    id: 'q4',
    question: '是否出现皮疹、明显乏力或持续头痛？',
    hint: '用于辅助识别是否需要更快就医。',
    options: [
      { label: '没有', score: 0 },
      { label: '有其中 1 项', score: 1 },
      { label: '有 2 项及以上', score: 3 },
    ],
  },
  {
    id: 'q5',
    question: '你或家人是否属于重点关注人群？',
    hint: '如老人、儿童、孕产妇、慢病患者。',
    options: [
      { label: '否', score: 0 },
      { label: '是，但目前状态稳定', score: 1 },
      { label: '是，且近期已有不适', score: 2 },
    ],
  },
]

export const reportTimelineTemplate: ReportTimelineItem[] = [
  {
    label: '已上报',
    detail: '系统已收到你的环境问题上报，并完成位置归档。',
    stamp: '今天 14:05',
    complete: true,
  },
  {
    label: '已受理',
    detail: '社区网格员已查看内容，正在确认现场情况。',
    stamp: '今天 14:18',
    complete: true,
  },
  {
    label: '处理中',
    detail: '已安排清理或消杀资源，预计 24 小时内完成处置。',
    stamp: '预计今天 18:00 前',
    complete: false,
  },
  {
    label: '已完成',
    detail: '处理完成后会向你返回结果，并邀请你评价服务体验。',
    stamp: '待更新',
    complete: false,
  },
]

