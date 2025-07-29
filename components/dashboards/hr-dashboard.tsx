"use client"

import { useState } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import DashboardHeader from "@/components/dashboard-header"
import HRManagement from "@/components/features/hr-management"
import EmployeeDirectory from "@/components/features/employee-directory"
import SettingsPanel from "@/components/features/settings-panel"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  Users,
  UserPlus,
  FileText,
  Calendar,
  TrendingUp,
  AlertTriangle,
  Award,
  Search,
  Settings,
  Building2,
  BarChart3,
  Globe,
  BookOpen,
  Clock,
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

interface HRDashboardProps {
  userInfo: UserInfo
}

export default function HRDashboard({ userInfo }: HRDashboardProps) {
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
    // HR-specific features
    { id: "employees", label: "Employee Management", icon: Users },
    { id: "onboarding", label: "HR Onboarding", icon: UserPlus },
    { id: "policies", label: "HR Policies", icon: FileText },
    { id: "analytics", label: "HR Analytics", icon: BarChart3 },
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
                  <h3 className="font-semibold mb-2">HR Portal</h3>
                  <p className="text-sm text-gray-600">Access HR documents</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Employee Records</h3>
                  <p className="text-sm text-gray-600">Manage employee data</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">HR Analytics</h3>
                  <p className="text-sm text-gray-600">View HR metrics</p>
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
      case "employees":
        return <HRManagement userInfo={userInfo} />
      case "onboarding":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold">HR Onboarding Management</h2>
            <p className="text-gray-600 mt-2">Employee onboarding workflows and tracking system coming soon.</p>
          </div>
        )
      case "policies":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold">HR Policies</h2>
            <p className="text-gray-600 mt-2">Company policies and documentation management coming soon.</p>
          </div>
        )
      case "analytics":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold">HR Analytics</h2>
            <p className="text-gray-600 mt-2">Comprehensive HR analytics and reporting dashboard coming soon.</p>
          </div>
        )
      default:
        return <HRDashboardOverview userInfo={userInfo} onNavigate={handleNavigate} />
    }
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-purple-50/30 via-pink-50/20 to-rose-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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

function HRDashboardOverview({ userInfo, onNavigate }: { userInfo: UserInfo; onNavigate: (section: string) => void }) {
  const stats = [
    {
      title: "Total Employees",
      value: "247",
      subtitle: "+12 this month",
      icon: Users,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50",
      darkBgColor: "dark:from-purple-900/20 dark:to-pink-900/20",
    },
    {
      title: "New Hires",
      value: "8",
      subtitle: "This month",
      icon: UserPlus,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      darkBgColor: "dark:from-green-900/20 dark:to-emerald-900/20",
    },
    {
      title: "Open Positions",
      value: "15",
      subtitle: "Across departments",
      icon: Building2,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
      darkBgColor: "dark:from-blue-900/20 dark:to-cyan-900/20",
    },
    {
      title: "Avg Performance",
      value: "4.2",
      subtitle: "Out of 5.0",
      icon: Award,
      color: "from-orange-500 to-amber-500",
      bgColor: "from-orange-50 to-amber-50",
      darkBgColor: "dark:from-orange-900/20 dark:to-amber-900/20",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <Card className="border-0 shadow-xl bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">HR Dashboard - {userInfo.name.split(" ")[0]} 👋</h1>
              <p className="text-purple-100 text-lg">Manage your workforce and HR operations efficiently.</p>
            </div>
            <div className="hidden md:block">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">247</div>
                <div className="text-sm text-purple-100">Total Employees</div>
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
              HR Alerts
            </CardTitle>
            <CardDescription>Items requiring HR attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="font-medium">Policy Violations</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">2 cases need review</p>
                  </div>
                </div>
                <Badge className="bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400">2</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium">Expiring Documents</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">5 documents expire soon</p>
                  </div>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400">5</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Pending Reviews</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">12 performance reviews</p>
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-400">12</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-purple-600" />
              Department Overview
            </CardTitle>
            <CardDescription>Employee distribution across departments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div>
                  <p className="font-medium">Engineering</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">85 employees</p>
                </div>
                <div className="text-2xl font-bold text-purple-600">34%</div>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div>
                  <p className="font-medium">Sales & Marketing</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">62 employees</p>
                </div>
                <div className="text-2xl font-bold text-green-600">25%</div>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div>
                  <p className="font-medium">Operations</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">45 employees</p>
                </div>
                <div className="text-2xl font-bold text-blue-600">18%</div>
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
    <p className="text-gray-600 mt-2">Welcome and onboarding documents for new employees.</p>
  </div>
)

const LeaveApplication = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Leave Application</h2>
    <p className="text-gray-600 mt-2">Apply for leave and track your leave balance.</p>
  </div>
)

const TimeSheet = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Time Sheet</h2>
    <p className="text-gray-600 mt-2">Record your work hours and submit your timesheet.</p>
  </div>
)

const FeedbackForm = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Feedback Form</h2>
    <p className="text-gray-600 mt-2">Provide feedback to your colleagues and managers.</p>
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
    <p className="text-gray-600 mt-2">Submit a support ticket for technical assistance.</p>
  </div>
)

const LearningModules = () => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Learning Modules</h2>
    <p className="text-gray-600 mt-2">Access training materials and learning resources.</p>
  </div>
)

const EmployeeProfile = ({ userInfo }: { userInfo: UserInfo }) => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">My Profile</h2>
    <p className="text-gray-600 mt-2">View and update your employee profile information.</p>
    <pre>{JSON.stringify(userInfo, null, 2)}</pre>
  </div>
)

const QuickActions = ({ userInfo, onNavigate }: { userInfo: UserInfo; onNavigate: (section: string) => void }) => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">Quick Actions</h2>
    <p className="text-gray-600 mt-2">Access frequently used actions and resources.</p>
    <button onClick={() => onNavigate("leave")} className="bg-blue-500 text-white p-2 rounded">
      Apply for Leave
    </button>
  </div>
)

const TeamInfo = ({ userInfo }: { userInfo: UserInfo }) => (
  <div className="p-6">
    <h2 className="text-2xl font-bold">My Team</h2>
    <p className="text-gray-600 mt-2">View information about your team members.</p>
    <pre>{JSON.stringify(userInfo, null, 2)}</pre>
  </div>
)
