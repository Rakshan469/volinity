"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Award,
  TrendingUp,
  Target,
  Activity,
  ChevronRight,
  Building2,
} from "lucide-react"
import { ExplorePage } from "./explore-page"
import { Homepage } from "./homepage"
import { SignInPage } from "./sign-in-page"
import { ReflectionPage } from "./reflection-page"
import { AchievementsPage } from "./achievements-page"
import { CASLogPage } from "./cas-log-page"
import { NGODirectoryPage } from "./ngo-directory-page"
import { LeaderboardPage } from "./leaderboard-page"
import { NGOSignupPage } from "./ngo-signup-page"
import { NGODashboard } from "./ngo-dashboard"
import { MyProfilePage } from "./my-profile-page"
import { NGOLoginPage } from "./ngo-login-page"
import { AboutPage } from "./about-page"
import { ContactPage } from "./contact-page"

const upcomingEvents = [
  {
    id: 1,
    title: "Beach Cleanup Drive",
    ngo: "Ocean Conservation Society",
    date: "2024-01-20",
    time: "09:00 AM",
    location: "Sunset Beach",
    casHours: 4,
    strand: "Service",
  },
  {
    id: 2,
    title: "Reading Program for Kids",
    ngo: "Literacy First Foundation",
    date: "2024-01-22",
    time: "02:00 PM",
    location: "Community Center",
    casHours: 3,
    strand: "Service",
  },
]

const completedEvents = [
  {
    id: 3,
    title: "Food Bank Volunteer",
    ngo: "City Food Bank",
    date: "2024-01-15",
    casHours: 5,
    strand: "Service",
    certificate: true,
    reflection: true,
  },
  {
    id: 4,
    title: "Art Workshop Assistant",
    ngo: "Creative Arts Center",
    date: "2024-01-10",
    casHours: 6,
    strand: "Creativity",
    certificate: true,
    reflection: false,
  },
]

const achievements = [
  { name: "First Steps", description: "Complete your first volunteering event", earned: true },
  { name: "Service Star", description: "Complete 25 hours of service", earned: true },
  { name: "Reflection Master", description: "Submit 10 reflections", earned: false },
  { name: "Community Champion", description: "Complete 50 hours total", earned: false },
]

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("homepage")

  const totalHours = 47
  const goalHours = 50
  const creativityHours = 15
  const activityHours = 12
  const serviceHours = 20

  if (activeTab === "homepage") {
    return <Homepage onNavigate={setActiveTab} />
  }

  if (activeTab === "about") {
    return <AboutPage onBack={() => setActiveTab("homepage")} />
  }

  if (activeTab === "contact") {
    return <ContactPage onBack={() => setActiveTab("homepage")} />
  }

  if (activeTab === "explore") {
    return <ExplorePage onBack={() => setActiveTab("dashboard")} />
  }

  if (activeTab === "signin") {
    return <SignInPage onNavigate={setActiveTab} />
  }

  if (activeTab === "reflections") {
    return <ReflectionPage onBack={() => setActiveTab("dashboard")} />
  }

  if (activeTab === "achievements") {
    return <AchievementsPage onBack={() => setActiveTab("dashboard")} />
  }

  if (activeTab === "cas-log") {
    return <CASLogPage onBack={() => setActiveTab("dashboard")} />
  }

  if (activeTab === "ngo-directory") {
    return <NGODirectoryPage onBack={() => setActiveTab("dashboard")} />
  }

  if (activeTab === "leaderboard") {
    return <LeaderboardPage onBack={() => setActiveTab("dashboard")} />
  }

  if (activeTab === "ngo-signup") {
    return <NGOSignupPage onNavigate={setActiveTab} />
  }

  if (activeTab === "ngo-login") {
    return <NGOLoginPage onNavigate={setActiveTab} />
  }

  if (activeTab === "ngo-dashboard") {
    return <NGODashboard onNavigate={setActiveTab} />
  }

  if (activeTab === "my-profile") {
    return <MyProfilePage onBack={() => setActiveTab("dashboard")} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row md:justify-center md:relative">
            <Button
              variant="ghost"
              onClick={() => setActiveTab("homepage")}
              className="self-start md:absolute md:top-0 md:left-0 text-xl md:text-2xl font-bold bg-transparent hover:bg-transparent p-0 h-auto mb-4 md:mb-0"
            >
              <span className="bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent text-3xl md:text-5xl">
                Volinity
              </span>
            </Button>
            <div className="text-center">
              <h1 className="font-bold text-gray-900 mb-2 text-3xl md:text-5xl">Welcome back, Rohan!</h1>
              <p className="text-gray-600 text-base md:text-lg">
                Track your Volunteering journey and discover new opportunities
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
            <Button
              variant={activeTab === "dashboard" ? "default" : "outline"}
              onClick={() => setActiveTab("dashboard")}
              className="whitespace-nowrap text-sm"
            >
              Dashboard
            </Button>
            <Button
              variant={activeTab === "explore" ? "default" : "outline"}
              onClick={() => setActiveTab("explore")}
              className="whitespace-nowrap text-sm"
            >
              Explore
            </Button>
            <Button
              variant={activeTab === "reflections" ? "default" : "outline"}
              onClick={() => setActiveTab("reflections")}
              className="whitespace-nowrap text-sm"
            >
              Reflections
            </Button>
            <Button
              variant={activeTab === "achievements" ? "default" : "outline"}
              onClick={() => setActiveTab("achievements")}
              className="whitespace-nowrap text-sm"
            >
              Achievements
            </Button>
            <Button
              variant={activeTab === "cas-log" ? "default" : "outline"}
              onClick={() => setActiveTab("cas-log")}
              className="whitespace-nowrap text-sm"
            >
              History
            </Button>
            <Button
              variant={activeTab === "ngo-directory" ? "default" : "outline"}
              onClick={() => setActiveTab("ngo-directory")}
              className="whitespace-nowrap text-sm"
            >
              NGOs
            </Button>
            <Button
              variant={activeTab === "leaderboard" ? "default" : "outline"}
              onClick={() => setActiveTab("leaderboard")}
              className="whitespace-nowrap text-sm"
            >
              🏆 Leaderboard
            </Button>
            <Button
              variant={activeTab === "my-profile" ? "default" : "outline"}
              onClick={() => setActiveTab("my-profile")}
              className="whitespace-nowrap text-sm"
            >
              👤 My Profile
            </Button>
            <Button
              variant={activeTab === "about" ? "default" : "outline"}
              onClick={() => setActiveTab("about")}
              className="whitespace-nowrap text-sm"
            >
              About
            </Button>
            <Button
              variant={activeTab === "contact" ? "default" : "outline"}
              onClick={() => setActiveTab("contact")}
              className="whitespace-nowrap text-sm"
            >
              Contact
            </Button>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          {/* Total Hours Card */}
          <Card
            className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer group"
            onClick={() => setActiveTab("cas-log")}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">📊 Total Hours</CardTitle>
              <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">17h</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: "34%" }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">33h to reach 50h goal</p>
            </CardContent>
          </Card>

          {/* My Next Badge Card */}
          <Card
            className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer group"
            onClick={() => setActiveTab("achievements")}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">🏅 My Next Badge</CardTitle>
              <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">Reflection Master</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: "70%" }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">3 reflections to earn</p>
            </CardContent>
          </Card>

          {/* Hours to Goal Card */}
          <Card
            className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer group"
            onClick={() => setActiveTab("explore")}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">🎯 Hours to Goal</CardTitle>
              <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">33h</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: "34%" }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">hours to reach 50h milestone</p>
            </CardContent>
          </Card>

          {/* Recent Activity Card */}
          <Card
            className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer group"
            onClick={() => setActiveTab("explore")}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">📍 Recent Activity</CardTitle>
              <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-teal-600">Beach Cleanup</div>
              <div className="flex items-center gap-1 mt-2">
                <Award className="h-3 w-3 text-yellow-500" />
                <span className="text-xs text-gray-500">4h logged • Jan 15</span>
              </div>
              <Badge variant="secondary" className="mt-1 text-xs">
                Service
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* CAS Progress */}
          <Card className="lg:col-span-2 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                Volunteering Progress Overview
              </CardTitle>
              <CardDescription className="text-sm md:text-base">Track your volunteering journey</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6 pt-0">
              <div className="space-y-3 md:space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Service Hours</span>
                  <span className="text-sm text-gray-500">17/50 hours</span>
                </div>
                <Progress value={34} className="h-2 md:h-3" />
              </div>

              <div className="grid grid-cols-3 gap-2 md:gap-4 pt-4">
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-blue-600">5</div>
                  <div className="text-xs text-gray-500">Events Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-green-600">3</div>
                  <div className="text-xs text-gray-500">Reflections Written</div>
                </div>
                <div className="text-center">
                  <div className="text-xl md:text-2xl font-bold text-purple-600">2</div>
                  <div className="text-xs text-gray-500">Badges Earned</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <Target className="h-4 w-4 md:h-5 md:w-5 text-green-600" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 md:space-y-3 p-4 md:p-6 pt-0">
              <Button
                className="w-full justify-start bg-transparent text-sm md:text-base"
                variant="outline"
                onClick={() => setActiveTab("explore")}
              >
                <MapPin className="h-4 w-4 mr-2" />
                Find New Events
              </Button>
              <Button
                className="w-full justify-start bg-transparent text-sm md:text-base"
                variant="outline"
                onClick={() => setActiveTab("reflections")}
              >
                <Activity className="h-4 w-4 mr-2" />
                Write Reflection
              </Button>
              <Button
                className="w-full justify-start bg-transparent text-sm md:text-base"
                variant="outline"
                onClick={() => setActiveTab("achievements")}
              >
                <Award className="h-4 w-4 mr-2" />
                View Achievements
              </Button>
              <Button
                className="w-full justify-start bg-transparent text-sm md:text-base"
                variant="outline"
                onClick={() => setActiveTab("ngo-directory")}
              >
                <Building2 className="h-4 w-4 mr-2" />
                Browse NGOs
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming Events */}
        <Card className="mt-4 md:mt-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="p-4 md:p-6">
            <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
              <Calendar className="h-4 w-4 md:h-5 md:w-5 text-indigo-600" />
              Upcoming Events
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              Your registered volunteering opportunities
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0">
            <div className="space-y-3 md:space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 md:p-4 border rounded-lg hover:bg-gray-50 transition-colors gap-3 sm:gap-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-lg md:text-xl">🌱</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">Cubbon Park Tree Plantation</h3>
                    <p className="text-xs md:text-sm text-gray-600">Bangalore Green Initiative</p>
                    <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Jan 28, 2025
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        9:00 AM - 1:00 PM
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        Cubbon Park
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-left sm:text-right flex-shrink-0">
                  <Badge variant="secondary" className="text-xs">
                    4 hours
                  </Badge>
                  <p className="text-xs text-gray-500 mt-1">2 days away</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 md:p-4 border rounded-lg hover:bg-gray-50 transition-colors gap-3 sm:gap-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-lg md:text-xl">🌊</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm md:text-base">Ulsoor Lake Cleanup Drive</h3>
                    <p className="text-xs md:text-sm text-gray-600">Bangalore Lakes Foundation</p>
                    <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-1 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Feb 3, 2025
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        8:00 AM - 12:00 PM
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        Ulsoor Lake
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-left sm:text-right flex-shrink-0">
                  <Badge variant="secondary" className="text-xs">
                    4 hours
                  </Badge>
                  <p className="text-xs text-gray-500 mt-1">1 week away</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="mt-4 md:mt-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="p-4 md:p-6">
            <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
              <Activity className="h-4 w-4 md:h-5 md:w-5 text-purple-600" />
              Recent Activity
            </CardTitle>
            <CardDescription className="text-sm md:text-base">Your latest volunteering accomplishments</CardDescription>
          </CardHeader>
          <CardContent className="p-4 md:p-6 pt-0">
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-3 md:gap-4 p-3 bg-green-50 rounded-lg">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="h-3 w-3 md:h-4 md:w-4 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">Completed Beach Cleanup Drive</p>
                  <p className="text-xs text-gray-500">Earned 4 CAS hours • Jan 15</p>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs flex-shrink-0">
                  +4h
                </Badge>
              </div>

              <div className="flex items-center gap-3 md:gap-4 p-3 bg-purple-50 rounded-lg">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="h-3 w-3 md:h-4 md:w-4 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">Earned "Community Helper" badge</p>
                  <p className="text-xs text-gray-500">For completing 3 community service events</p>
                </div>
                <Badge variant="secondary" className="bg-purple-100 text-purple-800 text-xs flex-shrink-0">
                  Badge
                </Badge>
              </div>

              <div className="flex items-center gap-3 md:gap-4 p-3 bg-blue-50 rounded-lg">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Activity className="h-3 w-3 md:h-4 md:w-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">Submitted reflection for Food Bank</p>
                  <p className="text-xs text-gray-500">Thoughtful reflection on community impact</p>
                </div>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs flex-shrink-0">
                  Reflection
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
