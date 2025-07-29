"use client"

import { useState } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import DashboardHeader from "@/components/dashboard-header"
import { CircularProgress } from "@/components/ui/circular-progress"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import TimeSheet from "@/components/features/time-sheet"
import LeaveApplication from "@/components/features/leave-application"
import SupportTicket from "@/components/features/support-ticket"
import CareerPortal from "@/components/features/career-portal"
import InductionMaterials from "@/components/features/induction-materials"
import LearningModules from "@/components/features/learning-modules"
import TeamInfo from "@/components/features/team-info"
import EmployeeDirectory from "@/components/features/employee-directory"
import EmployeeProfile from "@/components/features/employee-profile"
import SettingsPanel from "@/components/features/settings-panel"
import QuickActions from "@/components/features/quick-actions"
import {
  LayoutDashboard,
  Clock,
  Calendar,
  TicketIcon,
  Briefcase,
  BookOpen,
  GraduationCap,
  Users,
  Search,
  Settings,
  Zap,
  TrendingUp,
  CheckCircle,
  Coffee,
  Target,
  User,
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

interface EmployeeDashboardProps {
  userInfo: UserInfo
}

export default function EmployeeDashboard({ userInfo }: EmployeeDashboardProps) {
  const [activeSection, setActiveSection] = useState("dashboard")

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "timesheet", label: "Timesheet", icon: Clock },
    { id: "leave", label: "Leave Request", icon: Calendar },
    { id: "support", label: "Support", icon: TicketIcon },
    { id: "career", label: "Career Portal", icon: Briefcase },
    { id: "induction", label: "Induction", icon: BookOpen },
    { id: "learning", label: "Learning", icon: GraduationCap },
    { id: "team", label: "Team Info", icon: Users },
    { id: "directory", label: "Directory", icon: Search },
    { id: "profile", label: "My Profile", icon: User },
    { id: "quick-actions", label: "Quick Actions", icon: Zap },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  const handleNavigate = (section: string) => {
    setActiveSection(section)
  }

  const renderContent = () => {
    switch (activeSection) {
      case "timesheet":
        return <TimeSheet />
      case "leave":
        return <LeaveApplication />
      case "support":
        return <SupportTicket />
      case "career":
        return <CareerPortal />
      case "induction":
        return <InductionMaterials />
      case "learning":
        return <LearningModules />
      case "team":
        return <TeamInfo userInfo={userInfo} />
      case "directory":
        return <EmployeeDirectory userInfo={userInfo} />
      case "profile":
        return <EmployeeProfile userInfo={userInfo} />
      case "settings":
        return <SettingsPanel userInfo={userInfo} />
      case "quick-actions":
        return <QuickActions userInfo={userInfo} onNavigate={handleNavigate} />
      default:
        return <DashboardOverview userInfo={userInfo} onNavigate={handleNavigate} />
    }
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-orange-50/30 via-amber-50/20 to-yellow-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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

function DashboardOverview({ userInfo, onNavigate }: { userInfo: UserInfo; onNavigate: (section: string) => void }) {
  const currentHour = new Date().getHours()
  const hoursWorkedToday = 6.5
  const targetHours = 8

  const stats = [
    {
      title: "Hours Today",
      value: hoursWorkedToday,
      target: targetHours,
      icon: Clock,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
      darkBgColor: "dark:from-blue-900/20 dark:to-cyan-900/20",
    },
    {
      title: "This Week",
      value: "32.5h",
      subtitle: "of 40h target",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      darkBgColor: "dark:from-green-900/20 dark:to-emerald-900/20",
    },
    {
      title: "Leave Balance",
      value: "18",
      subtitle: "days remaining",
      icon: Calendar,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50",
      darkBgColor: "dark:from-purple-900/20 dark:to-pink-900/20",
    },
    {
      title: "Tasks Done",
      value: "12",
      subtitle: "this week",
      icon: CheckCircle,
      color: "from-orange-500 to-amber-500",
      bgColor: "from-orange-50 to-amber-50",
      darkBgColor: "dark:from-orange-900/20 dark:to-amber-900/20",
    },
  ]

  const quickActions = [
    {
      title: "Log Time",
      description: "Quick timesheet entry",
      icon: Clock,
      action: () => onNavigate("timesheet"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Request Leave",
      description: "Submit time off request",
      icon: Calendar,
      action: () => onNavigate("leave"),
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Get Help",
      description: "Create support ticket",
      icon: TicketIcon,
      action: () => onNavigate("support"),
      color: "from-orange-500 to-amber-500",
    },
    {
      title: "Team Info",
      description: "View team members",
      icon: Users,
      action: () => onNavigate("team"),
      color: "from-purple-500 to-pink-500",
    },
  ]

  const recentActivities = [
    {
      action: "Submitted timesheet for week ending Dec 22",
      time: "2 hours ago",
      icon: Clock,
      type: "success",
    },
    {
      action: "Completed cybersecurity training module",
      time: "1 day ago",
      icon: GraduationCap,
      type: "success",
    },
    {
      action: "Leave request approved for Dec 25-26",
      time: "2 days ago",
      icon: Calendar,
      type: "info",
    },
    {
      action: "Updated profile information",
      time: "3 days ago",
      icon: Users,
      type: "info",
    },
  ]

  const upcomingEvents = [
    {
      title: "Team Meeting",
      time: "Tomorrow 10:00 AM",
      type: "meeting",
      priority: "high",
    },
    {
      title: "Project Deadline",
      time: "Friday 5:00 PM",
      type: "deadline",
      priority: "high",
    },
    {
      title: "Training Session",
      time: "Next Monday 2:00 PM",
      type: "training",
      priority: "medium",
    },
    {
      title: "Performance Review",
      time: "Next Week",
      type: "review",
      priority: "medium",
    },
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "success":
        return "text-green-600 dark:text-green-400"
      case "info":
        return "text-blue-600 dark:text-blue-400"
      case "warning":
        return "text-yellow-600 dark:text-yellow-400"
      default:
        return "text-gray-600 dark:text-gray-400"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getGreeting = () => {
    if (currentHour < 12) return "Good morning"
    if (currentHour < 17) return "Good afternoon"
    return "Good evening"
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden">
        <Card className="border-0 shadow-xl bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">
                  {getGreeting()}, {userInfo.name.split(" ")[0]}! 👋
                </h1>
                <p className="text-orange-100 text-lg">
                  Ready to make today productive? Here's your dashboard overview.
                </p>
              </div>
              <div className="hidden md:block">
                <div className="relative">
                  <CircularProgress
                    value={hoursWorkedToday}
                    max={targetHours}
                    size={120}
                    strokeWidth={8}
                    className="drop-shadow-lg"
                  >
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{hoursWorkedToday}h</div>
                      <div className="text-sm text-orange-100">Today</div>
                    </div>
                  </CircularProgress>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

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
      <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-orange-600" />
            Quick Actions
          </CardTitle>
          <CardDescription>Fast access to your most-used features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon
              return (
                <Button
                  key={index}
                  onClick={action.action}
                  variant="outline"
                  className="h-20 flex flex-col items-center gap-2 bg-white/60 dark:bg-gray-700/60 hover:bg-white dark:hover:bg-gray-700 border-gray-200/50 hover:border-orange-300 hover:shadow-md transition-all duration-200 group"
                >
                  <div
                    className={`p-2 bg-gradient-to-r ${action.color} rounded-lg shadow-md group-hover:scale-110 transition-transform duration-200`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{action.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{action.description}</p>
                  </div>
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Recent Activities
            </CardTitle>
            <CardDescription>Your latest actions and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => {
                const Icon = activity.icon
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700 ${getActivityIcon(activity.type)}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{activity.action}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              Upcoming Events
            </CardTitle>
            <CardDescription>Your schedule and important dates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{event.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{event.time}</p>
                    </div>
                  </div>
                  <Badge className={getPriorityColor(event.priority)}>{event.priority}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Motivational Quote */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-purple-200/50">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg">
              <Coffee className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">Daily Inspiration</h4>
              <p className="text-gray-600 dark:text-gray-400 italic">
                "Success is not final, failure is not fatal: it is the courage to continue that counts." - Winston
                Churchill
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
