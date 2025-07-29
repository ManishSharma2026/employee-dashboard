"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Eye, EyeOff, Loader2 } from "lucide-react"

// Enhanced mock user database with reporting structure
const mockUsers = {
  "john.doe@company.com": {
    role: "employee",
    name: "John Doe",
    department: "Engineering",
    reportsTo: "jane.manager@company.com",
    managerName: "Jane Smith",
    employeeId: "EMP001",
    position: "Senior Software Engineer",
    joinDate: "2022-03-15",
  },
  "jane.manager@company.com": {
    role: "manager",
    name: "Jane Smith",
    department: "Engineering",
    reportsTo: "ceo@company.com",
    managerName: "CEO",
    employeeId: "MGR001",
    position: "Engineering Manager",
    joinDate: "2020-01-10",
  },
  "hr.admin@company.com": {
    role: "hr",
    name: "Sarah Johnson",
    department: "Human Resources",
    reportsTo: "ceo@company.com",
    managerName: "CEO",
    employeeId: "HR001",
    position: "HR Director",
    joinDate: "2019-06-20",
  },
  "it.support@company.com": {
    role: "it",
    name: "Mike Wilson",
    department: "IT Support",
    reportsTo: "cto@company.com",
    managerName: "CTO",
    employeeId: "IT001",
    position: "IT Manager",
    joinDate: "2021-08-05",
  },
}

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  useEffect(() => {
    // Check if user is already logged in
    const storedUserType = localStorage.getItem("userType")
    const storedUserEmail = localStorage.getItem("userEmail")
    if (storedUserType && storedUserEmail) {
      router.push("/dashboard")
    }
  }, [router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check if user exists in mock database
    const user = mockUsers[email as keyof typeof mockUsers]

    if (user && password) {
      // Store enhanced user info
      localStorage.setItem("userType", user.role)
      localStorage.setItem("userEmail", email)
      localStorage.setItem("userName", user.name)
      localStorage.setItem("userDepartment", user.department)
      localStorage.setItem("userReportsTo", user.reportsTo)
      localStorage.setItem("userManagerName", user.managerName)
      localStorage.setItem("userEmployeeId", user.employeeId)
      localStorage.setItem("userPosition", user.position)
      localStorage.setItem("userJoinDate", user.joinDate)

      router.push("/dashboard")
    } else {
      setError("Invalid email or password. Please try again.")
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-xl">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto mb-6 w-16 h-16 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 bg-clip-text text-transparent">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-gray-600 text-lg">Sign in to access your employee portal</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 pr-12"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-12 px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-gray-400" />
                    ) : (
                      <Eye className="h-4 w-4 text-gray-400" />
                    )}
                  </Button>
                </div>
              </div>

              {error && (
                <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">{error}</div>
              )}

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <div className="text-center">
              <Button variant="link" className="text-sm text-gray-600 hover:text-indigo-600">
                Forgot your password?
              </Button>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                Demo accounts: john.doe@company.com, jane.manager@company.com, hr.admin@company.com,
                it.support@company.com
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
