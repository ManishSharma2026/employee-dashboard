"use client"

import { useState } from "react"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import DashboardHeader from "@/components/dashboard-header"
import EmployeeProfile from "@/components/features/employee-profile"
import SettingsPanel from "@/components/features/settings-panel"
import EmployeeDirectory from "@/components/features/employee-directory"
import TeamInfo from "@/components/features/team-info"
import LeaveApplication from "@/components/features/leave-application"
import TimeSheet from "@/components/features/time-sheet"
import SupportTicket from "@/components/features/support-ticket"
import CareerPortal from "@/components/features/career-portal"
import InductionMaterials from "@/components/features/induction-materials"
import LearningModules from "@/components/features/learning-modules"
import FeedbackForm from "@/components/features/feedback-form"
import QuickActions from "@/components/features/quick-actions"
import AssetManagement from "@/components/features/asset-management"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  Monitor,
  Shield,
  HardDrive,
  Wifi,
  Server,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Settings,
  User,
  Calendar,
  MessageSquare,
  Award,
  TicketIcon,
  BookOpen,
  Globe,
  Zap,
  Search,
  TrendingUp,
  Activity,
  Database,
  Lock,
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

interface ITDashboardProps {
  userInfo: UserInfo
}

export default function ITDashboard({ userInfo }: ITDashboardProps) {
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
    // IT-specific features
    { id: "it-tickets", label: "IT Tickets", icon: TicketIcon },
    { id: "assets", label: "Asset Management", icon: HardDrive },
    { id: "security", label: "Security", icon: Shield },
    { id: "infrastructure", label: "Infrastructure", icon: Server },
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
              <p className="text-gray-600">Access your work applications and IT tools</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Standard applications */}
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Monitor className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold mb-2">System Monitor</h3>
                  <p className="text-sm text-gray-600">Monitor system performance</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Server className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Server Management</h3>
                  <p className="text-sm text-gray-600">Manage company servers</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Security Center</h3>
                  <p className="text-sm text-gray-600">Security monitoring</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <HardDrive className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Asset Tracker</h3>
                  <p className="text-sm text-gray-600">Track IT assets</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Wifi className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Network Tools</h3>
                  <p className="text-sm text-gray-600">Network diagnostics</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Database className="w-6 h-6 text-teal-600" />
                  </div>
                  <h3 className="font-semibold mb-2">Database Admin</h3>
                  <p className="text-sm text-gray-600">Database management</p>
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
      case "it-tickets":
        return <ITTicketManagement userInfo={userInfo} />
      case "assets":
        return <AssetManagement userInfo={userInfo} />
      case "security":
        return <SecurityCenter userInfo={userInfo} />
      case "infrastructure":
        return <InfrastructureMonitoring userInfo={userInfo} />
      default:
        return <ITDashboardOverview userInfo={userInfo} onNavigate={handleNavigate} />
    }
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-blue-50/30 via-indigo-50/20 to-purple-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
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

function ITDashboardOverview({ userInfo, onNavigate }: { userInfo: UserInfo; onNavigate: (section: string) => void }) {
  const stats = [
    {
      title: "System Uptime",
      value: "99.9%",
      subtitle: "Last 30 days",
      icon: Activity,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50",
      darkBgColor: "dark:from-green-900/20 dark:to-emerald-900/20",
    },
    {
      title: "Open Tickets",
      value: "23",
      subtitle: "5 high priority",
      icon: TicketIcon,
      color: "from-orange-500 to-amber-500",
      bgColor: "from-orange-50 to-amber-50",
      darkBgColor: "dark:from-orange-900/20 dark:to-amber-900/20",
    },
    {
      title: "Security Alerts",
      value: "2",
      subtitle: "Requires attention",
      icon: Shield,
      color: "from-red-500 to-pink-500",
      bgColor: "from-red-50 to-pink-50",
      darkBgColor: "dark:from-red-900/20 dark:to-pink-900/20",
    },
    {
      title: "Assets Managed",
      value: "247",
      subtitle: "Hardware & Software",
      icon: HardDrive,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50",
      darkBgColor: "dark:from-blue-900/20 dark:to-cyan-900/20",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <Card className="border-0 shadow-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">IT Dashboard - {userInfo.name.split(" ")[0]} 👨‍💻</h1>
              <p className="text-blue-100 text-lg">Monitor systems, manage assets, and support the organization.</p>
            </div>
            <div className="hidden md:block">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">99.9%</div>
                <div className="text-sm text-blue-100">System Uptime</div>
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
              System Alerts
            </CardTitle>
            <CardDescription>Critical system notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="font-medium">Security Alert</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Unusual login activity detected</p>
                  </div>
                </div>
                <Badge className="bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400">High</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Server className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium">Server Maintenance</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Scheduled for tonight at 2 AM</p>
                  </div>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400">
                  Medium
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <HardDrive className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Storage Usage</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Database server at 85% capacity</p>
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-400">Info</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Monitor className="w-5 h-5 text-blue-600" />
              System Status
            </CardTitle>
            <CardDescription>Current system health overview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Web Servers</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">All systems operational</p>
                  </div>
                </div>
                <div className="text-2xl font-bold text-green-600">✓</div>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Database</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Running smoothly</p>
                  </div>
                </div>
                <div className="text-2xl font-bold text-green-600">✓</div>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex items-center gap-3">
                  <Wifi className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium">Network</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Minor latency issues</p>
                  </div>
                </div>
                <div className="text-2xl font-bold text-yellow-600">⚠</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function ITTicketManagement({ userInfo }: { userInfo: UserInfo }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">IT Ticket Management</h2>
        <p className="text-gray-600">Manage and resolve IT support tickets from employees</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-red-600">High Priority</CardTitle>
            <CardDescription>5 tickets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg">
                <p className="font-medium">Server Down</p>
                <p className="text-sm text-gray-600">Marketing department</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <p className="font-medium">Email System Issue</p>
                <p className="text-sm text-gray-600">Company-wide</p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-yellow-600">Medium Priority</CardTitle>
            <CardDescription>12 tickets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-yellow-50 rounded-lg">
                <p className="font-medium">Software Installation</p>
                <p className="text-sm text-gray-600">John Doe - Sales</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <p className="font-medium">Printer Issues</p>
                <p className="text-sm text-gray-600">HR Department</p>
                <p className="text-xs text-gray-500">2 days ago</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-green-600">Low Priority</CardTitle>
            <CardDescription>6 tickets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="font-medium">Password Reset</p>
                <p className="text-sm text-gray-600">Sarah Johnson</p>
                <p className="text-xs text-gray-500">3 days ago</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="font-medium">Account Access</p>
                <p className="text-sm text-gray-600">Mike Wilson</p>
                <p className="text-xs text-gray-500">1 week ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function SecurityCenter({ userInfo }: { userInfo: UserInfo }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Security Center</h2>
        <p className="text-gray-600">Monitor security threats and system vulnerabilities</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-red-600" />
              Security Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="font-medium">Failed Login Attempts</p>
                  <p className="text-sm text-gray-600">15 attempts from unknown IP</p>
                </div>
                <Badge variant="destructive">Critical</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium">Outdated Software</p>
                  <p className="text-sm text-gray-600">23 systems need updates</p>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Firewall Status</span>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Antivirus</span>
                <Badge className="bg-green-100 text-green-800">Updated</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Backup Status</span>
                <Badge className="bg-green-100 text-green-800">Complete</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function InfrastructureMonitoring({ userInfo }: { userInfo: UserInfo }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Infrastructure Monitoring</h2>
        <p className="text-gray-600">Monitor servers, networks, and system performance</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Server className="w-5 h-5 text-blue-600" />
              Servers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Web Server 1</span>
                <Badge className="bg-green-100 text-green-800">Online</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Web Server 2</span>
                <Badge className="bg-green-100 text-green-800">Online</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Database Server</span>
                <Badge className="bg-yellow-100 text-yellow-800">High Load</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="w-5 h-5 text-purple-600" />
              Network
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>Main Network</span>
                <Badge className="bg-green-100 text-green-800">Stable</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>Guest Network</span>
                <Badge className="bg-green-100 text-green-800">Stable</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span>VPN</span>
                <Badge className="bg-yellow-100 text-yellow-800">Slow</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-orange-600" />
              Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>CPU Usage</span>
                <span className="font-bold">45%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Memory Usage</span>
                <span className="font-bold">67%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Disk Usage</span>
                <span className="font-bold">82%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
