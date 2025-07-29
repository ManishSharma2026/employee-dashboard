"use client"

import { useState } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import DashboardHeader from "@/components/dashboard-header"
import ManagerApprovals from "@/components/features/manager-approvals"
import TeamInfo from "@/components/features/team-info"
import EmployeeDirectory from "@/components/features/employee-directory"
import SettingsPanel from "@/components/features/settings-panel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  Calendar,
  Clock,
  TrendingUp,
  AlertTriangle,
  Award,
  Search,
  Settings,
  UserCheck,
  FileText,
  BarChart3,
  Globe,
  BookOpen,
  MessageSquare,
  TicketIcon,
  User,
  Zap,
} from "lucide-react"

interface UserInfo {
  email: string
  name: string
  department: string
  type: string
  reportsTo?: string
  managerName?: string
  employeeId?: string
  position?: string
  joinDate?: string
}

interface ManagerDashboardProps {
  userInfo: UserInfo
}

export default function ManagerDashboard({ userInfo }: ManagerDashboardProps) {
  const [activeSection, setActiveSection] = useState("dashboard")

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "applications", label: "Applications", icon: Globe },
    { id: "induction", label: "Induction", icon: BookOpen },
    { id: "leave", label: "My Leave", icon: Calendar },
    { id: "timesheet", label: "My Timesheet", icon: Clock },
    { id: "feedback", label: "Feedback", icon: MessageSquare },
    { id: "career", label: "Career", icon: Award },
    { id: "support", label: "Support", icon: TicketIcon },
    { id: "learning", label: "Learning", icon: BookOpen },
    { id: "team", label: "My Team", icon: Users },
    { id: "directory", label: "Directory", icon: Search },
    { id: "profile", label: "My Profile", icon: User },
    { id: "quick-actions", label: "Quick Actions", icon: Zap },
    { id: "settings", label: "Settings", icon: Settings },
    // Manager-specific features
    { id: "approvals", label: "Team Approvals", icon: CheckSquare },
    { id: "reports", label: "Team Reports", icon: BarChart3 },
    { id: "performance", label: "Performance Mgmt", icon: Award },
  ]

  const handleNavigate = (section: string) => {
    setActiveSection(section)
  }

  const renderContent = () => {
    switch (activeSection) {
      case "applications":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Applications</h2>
              <p className="text-gray-600">Access your work applications and tools</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Standard applications */}
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Document Portal</h3>
                  <p className="text-sm text-gray-600">Access company documents</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Team Collaboration</h3>
                  <p className="text-sm text-gray-600">Collaborate with your team</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Analytics Dashboard</h3>
                  <p className="text-sm text-gray-600">View team analytics</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )
      case "induction":
        return <InductionMaterials />
      case "leave":
        return <LeaveApplication />
      case "timesheet":
        return <TimeSheet />
      case "feedback":
        return <FeedbackForm />
      case "career":
        return <CareerPortal />
      case "support":
        return <SupportTicket />
      case "learning":
        return <LearningModules />
      case "profile":
        return <EmployeeProfile userInfo={userInfo} />
      case "quick-actions":
        return <QuickActions userInfo={userInfo} onNavigate={handleNavigate} />
      case "settings":
        return <SettingsPanel userInfo={userInfo} />
      case "directory":
        return <EmployeeDirectory userInfo={userInfo} />
      case "team":
        return <TeamInfo userInfo={userInfo} />
      case "approvals":
        return <ManagerApprovals userInfo={userInfo} />
      case "reports":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold">Team Reports & Analytics</h2>
            <p className="text-gray-600 mt-2">Team performance reports and analytics dashboard coming soon.</p>
          </div>
        )
      case "performance":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold">Performance Management</h2>
            <p className="text-gray-600 mt-2">Employee performance tracking and review system coming soon.</p>
          </div>
        )
      default:
        return <ManagerDashboardOverview userInfo={userInfo} onNavigate={handleNavigate} />
    }
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-emerald-50/30 via-teal-50/20 to-cyan-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <AppSidebar
          items={sidebarItems}
          activeItem={activeSection}
          onItemClick={setActiveSection}
          userInfo={userInfo}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <DashboardHeader userInfo={userInfo} onSettingsClick={() => handleNavigate("settings")} />
          <main className="flex-1 overflow-y-auto p-6">{renderContent()}</main>
        </div>
      </div>
    </SidebarProvider>
  )
}

function ManagerDashboardOverview({
  userInfo,
  onNavigate,
}: { userInfo: UserInfo; onNavigate: (section: string) => void }) {
  const stats = [
    {
      title: "Team Members",
      value: "12",
      subtitle: "Direct reports",
      icon: Users,
      color: "from-emerald-500 to-teal-500",
      bgColor: "from-emerald-50 to-teal-50",
      darkBgColor: "dark:from-emerald-900/20 dark:to-teal-900/20",
    },
    {
      title: "Pending Approvals",
      value: "8",
      subtitle: "Require action",
      icon: CheckSquare,
      color: "from-orange-500 to-amber-500",
      bgColor: "from-orange-50 to-amber-50",
      darkBgColor: "dark:from-orange-900/20 dark:to-amber-900/20",
    },
    {
      title: "Team Performance",
      value: "4.2",
      subtitle: "Average rating",
      icon: Award,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50",
      darkBgColor: "dark:from-purple-900/20 dark:to-pink-900/20",
    },
    {
      title: "This Month",
      value: "95%",
      subtitle: "Attendance rate",
      icon: UserCheck,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
      darkBgColor: "dark:from-blue-900/20 dark:to-cyan-900/20",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <Card className="border-0 shadow-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {userInfo.name.split(" ")[0]}! 👋</h1>
              <p className="text-emerald-100 text-lg">Here's what's happening with your team today.</p>
            </div>
            <div className="hidden md:block">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">12</div>
                <div className="text-sm text-emerald-100">Team Members</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card
              key={index}
              className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${stat.bgColor} ${stat.darkBgColor} backdrop-blur-sm hover:scale-105 cursor-pointer`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 bg-gradient-to-r ${stat.color} rounded-xl shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
                  {stat.subtitle && <p className="text-xs text-gray-500 dark:text-gray-400">{stat.subtitle}</p>}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              Pending Actions
            </CardTitle>
            <CardDescription>Items requiring your immediate attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-medium">Leave Requests</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">3 pending approvals</p>
                  </div>
                </div>
                <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-400">3</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Timesheets</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">2 pending reviews</p>
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-400">2</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Expense Reports</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">3 pending approvals</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400">3</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-600" />
              Team Overview
            </CardTitle>
            <CardDescription>Your team at a glance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <div>
                  <p className="font-medium">Present Today</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">11 of 12 team members</p>
                </div>
                <div className="text-2xl font-bold text-emerald-600">92%</div>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div>
                  <p className="font-medium">On Leave</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">1 team member</p>
                </div>
                <div className="text-2xl font-bold text-purple-600">1</div>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div>
                  <p className="font-medium">Remote Today</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">4 team members</p>
                </div>
                <div className="text-2xl font-bold text-blue-600">4</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

const InductionMaterials = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Induction Materials</h2>
    <p className="text-gray-600 mt-2">Welcome to the team! Here are some resources to get you started.</p>
  </div>
)

const LeaveApplication = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Leave Application</h2>
    <p className="text-gray-600 mt-2">Apply for leave here.</p>
  </div>
)

const TimeSheet = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Timesheet</h2>
    <p className="text-gray-600 mt-2">Record your working hours.</p>
  </div>
)

const FeedbackForm = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Feedback Form</h2>
    <p className="text-gray-600 mt-2">Share your feedback with us.</p>
  </div>
)

const CareerPortal = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Career Portal</h2>
    <p className="text-gray-600 mt-2">Explore career opportunities within the company.</p>
  </div>
)

const SupportTicket = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Support Ticket</h2>
    <p className="text-gray-600 mt-2">Submit a support ticket for assistance.</p>
  </div>
)

const LearningModules = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Learning Modules</h2>
    <p className="text-gray-600 mt-2">Access learning resources and modules.</p>
  </div>
)

const EmployeeProfile = ({ userInfo }: { userInfo: UserInfo }) => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">My Profile</h2>
    <p className="text-gray-600 mt-2">View and update your profile information.</p>
    <pre>{JSON.stringify(userInfo, null, 2)}</pre>
  </div>
)

const QuickActions = ({ userInfo, onNavigate }: { userInfo: UserInfo; onNavigate: (section: string) => void }) => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Quick Actions</h2>
    <p className="text-gray-600 mt-2">Access frequently used actions.</p>
    <button onClick={() => onNavigate("leave")}>Apply for Leave</button>
  </div>
)
