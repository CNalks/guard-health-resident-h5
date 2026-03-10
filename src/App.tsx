import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AlertDetailPage } from './pages/AlertDetailPage'
import { AlertsPage } from './pages/AlertsPage'
import { ConsultationPage } from './pages/ConsultationPage'
import { EducationPage } from './pages/EducationPage'
import { HomePage } from './pages/HomePage'
import { NavigationPage } from './pages/NavigationPage'
import { ProfilePage } from './pages/ProfilePage'
import { ReportPage } from './pages/ReportPage'
import { ReportProgressPage } from './pages/ReportProgressPage'
import { ServicesPage } from './pages/ServicesPage'
import { SymptomAssessmentPage } from './pages/SymptomAssessmentPage'

function RoutedShell({
  title,
  subtitle,
  showBack,
  children,
}: {
  title: string
  subtitle?: string
  showBack?: boolean
  children: React.ReactNode
}) {
  return (
    <AppShell showBack={showBack} subtitle={subtitle} title={title}>
      {children}
    </AppShell>
  )
}

export default function App() {
  return (
    <Routes>
      <Route
        element={
          <RoutedShell subtitle="接收差异化提醒，快速完成自我防护与互动反馈。" title="守护健康">
            <HomePage />
          </RoutedShell>
        }
        path="/"
      />
      <Route
        element={
          <RoutedShell subtitle="把风险提示翻译成居民可执行的提醒。" title="健康提醒">
            <AlertsPage />
          </RoutedShell>
        }
        path="/alerts"
      />
      <Route
        element={
          <RoutedShell showBack subtitle="查看提醒原因、影响人群与对应行动建议。" title="提醒详情">
            <AlertDetailPage />
          </RoutedShell>
        }
        path="/alerts/:alertId"
      />
      <Route
        element={
          <RoutedShell subtitle="症状自评、咨询、上报、就医导航统一汇总。" title="健康服务">
            <ServicesPage />
          </RoutedShell>
        }
        path="/services"
      />
      <Route
        element={
          <RoutedShell showBack subtitle="5 步快速判断当前风险，并给出下一步建议。" title="症状自评">
            <SymptomAssessmentPage />
          </RoutedShell>
        }
        path="/assessment"
      />
      <Route
        element={
          <RoutedShell showBack subtitle="基础问题由 AI 辅助解答，复杂情况可转社区医生。" title="健康咨询">
            <ConsultationPage />
          </RoutedShell>
        }
        path="/consultation"
      />
      <Route
        element={
          <RoutedShell showBack subtitle="发现积水、垃圾堆放或蚊虫孳生地，可一键提交。" title="环境上报">
            <ReportPage />
          </RoutedShell>
        }
        path="/report"
      />
      <Route
        element={
          <RoutedShell showBack subtitle="实时查看社区受理与处置进度。" title="上报进度">
            <ReportProgressPage />
          </RoutedShell>
        }
        path="/report/progress"
      />
      <Route
        element={
          <RoutedShell showBack subtitle="为线下就诊、发热门诊或社区服务中心提供参考。" title="就医导航">
            <NavigationPage />
          </RoutedShell>
        }
        path="/navigation"
      />
      <Route
        element={
          <RoutedShell subtitle="根据社区风险变化，主动学习重点防护知识。" title="健康科普">
            <EducationPage />
          </RoutedShell>
        }
        path="/education"
      />
      <Route
        element={
          <RoutedShell subtitle="管理家庭关注标签、提醒偏好与服务记录。" title="我的">
            <ProfilePage />
          </RoutedShell>
        }
        path="/profile"
      />
    </Routes>
  )
}
