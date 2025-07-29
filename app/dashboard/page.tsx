"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import EmployeeDashboard from "@/components/dashboards/employee-dashboard"
import ManagerDashboard from "@/components/dashboards/manager-dashboard"
import HRDashboard from "@/components/dashboards/hr-dashboard"
import ITDashboard from "@/components/dashboards/it-dashboard"
import { Loader2 } from "lucide-react"

export default function Dashboard() {
  const [userType, setUserType] = useState<string | null>(null)
  const [userInfo, setUserInfo] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const storedUserType = localStorage.getItem("userType")
    const storedUserEmail = localStorage.getItem("userEmail")
    const storedUserName = localStorage.getItem("userName")
    const storedUserDepartment = localStorage.getItem("userDepartment")
    const storedUserReportsTo = localStorage.getItem("userReportsTo")
    const storedUserManagerName = localStorage.getItem("userManagerName")
    const storedUserEmployeeId = localStorage.getItem("userEmployeeId")
    const storedUserPosition = localStorage.getItem("userPosition")
    const storedUserJoinDate = localStorage.getItem("userJoinDate")

    if (!storedUserType || !storedUserEmail) {
      router.push("/")
      return
    }

    setUserType(storedUserType)
    setUserInfo({
      email: storedUserEmail,
      name: storedUserName || storedUserEmail,
      department: storedUserDepartment || "Unknown",
      type: storedUserType,
      reportsTo: storedUserReportsTo,
      managerName: storedUserManagerName,
      employeeId: storedUserEmployeeId,
      position: storedUserPosition,
      joinDate: storedUserJoinDate,
    })
    setIsLoading(false)
  }, [router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-indigo-600" />
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!userType || !userInfo) {
    return null
  }

  const renderDashboard = () => {
    switch (userType) {
      case "employee":
        return <EmployeeDashboard userInfo={userInfo} />
      case "manager":
        return <ManagerDashboard userInfo={userInfo} />
      case "hr":
        return <HRDashboard userInfo={userInfo} />
      case "it":
        return <ITDashboard userInfo={userInfo} />
      default:
        return <div>Invalid user type</div>
    }
  }

  return renderDashboard()
}
