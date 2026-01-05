"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  Calendar,
  Users,
  Clock,
  Plus,
  Settings,
  LogOut,
  Building2,
  Eye,
  Edit,
  UserCheck,
  TrendingUp,
  Activity,
} from "lucide-react"
import { NGOCreateEventPage } from "./ngo-create-event-page"
import { NGOManageEventsPage } from "./ngo-manage-events-page"
import { NGOViewApplicantsPage } from "./ngo-view-applicants-page"
import { NGOProfileSettingsPage } from "./ngo-profile-settings-page"
import { NGOEditEventPage } from "./ngo-edit-event-page"
import { NGOViewEventPage } from "./ngo-view-event-page"

interface NGODashboardProps {
  onNavigate: (tab: string) => void
}

const recentSignups = [
  {
    id: 1,
    studentName: "Rohan Tengli",
    eventTitle: "Tree Planting Drive",
    signupDate: "2025-01-20",
    school: "International School Bangalore",
    status: "Applied",
  },
  {
    id: 2,
    studentName: "Priya Sharma",
    eventTitle: "Community Garden Project",
    signupDate: "2025-01-19",
    school: "Greenwood High",
    status: "Applied",
  },
  {
    id: 3,
    studentName: "Arjun Patel",
    eventTitle: "Tree Planting Drive",
    signupDate: "2025-01-18",
    school: "Oakridge International",
    status: "Applied",
  },
]

const upcomingEvents = [
  {
    id: 1,
    title: "Tree Planting Drive",
    date: "2025-02-15",
    signups: 12,
    maxParticipants: 25,
    status: "Active",
  },
  {
    id: 2,
    title: "Community Garden Project",
    date: "2025-02-20",
    signups: 8,
    maxParticipants: 15,
    status: "Active",
  },
]

export function NGODashboard({ onNavigate }: NGODashboardProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null)

  if (activeTab === "create-event") {
    return <NGOCreateEventPage onBack={() => setActiveTab("overview")} onNavigate={onNavigate} />
  }

  if (activeTab === "manage-events") {
    return (
      <NGOManageEventsPage
        onBack={() => setActiveTab("overview")}
        onViewApplicants={(eventId) => {
          setSelectedEventId(eventId)
          setActiveTab("view-applicants")
        }}
      />
    )
  }

  if (activeTab === "view-applicants") {
    return <NGOViewApplicantsPage eventId={selectedEventId} onBack={() => setActiveTab("manage-events")} />
  }

  if (activeTab === "profile-settings") {
    return <NGOProfileSettingsPage onBack={() => setActiveTab("overview")} />
  }

  if (activeTab === "edit-event") {
    return (
      <NGOEditEventPage
        eventId={selectedEventId}
        onBack={() => setActiveTab("overview")}
        onSave={() => setActiveTab("overview")}
      />
    )
  }

  if (activeTab === "view-event") {
    return (
      <NGOViewEventPage
        eventId={selectedEventId}
        onBack={() => setActiveTab("overview")}
        onEdit={(eventId) => {
          setSelectedEventId(eventId)
          setActiveTab("edit-event")
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Volinity
            </h1>
            <button
              onClick={() => onNavigate("ngo-dashboard")}
              className="text-sm text-gray-600 mt-1 hover:text-blue-600 transition-colors cursor-pointer"
            >
              NGO Dashboard
            </button>
          </div>

          <nav className="mt-6">
            <div className="px-3 space-y-1">
              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "overview"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <BarChart3 className="h-4 w-4 mr-3" />
                Dashboard Overview
              </button>

              <button
                onClick={() => setActiveTab("create-event")}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "create-event"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Plus className="h-4 w-4 mr-3" />
                Create Event
              </button>

              <button
                onClick={() => setActiveTab("manage-events")}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "manage-events"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Calendar className="h-4 w-4 mr-3" />
                Manage Events
              </button>

              <button
                onClick={() => setActiveTab("view-applicants")}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "view-applicants"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Users className="h-4 w-4 mr-3" />
                View Applicants
              </button>

              <button
                onClick={() => setActiveTab("profile-settings")}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === "profile-settings"
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Settings className="h-4 w-4 mr-3" />
                Profile Settings
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 px-3">
              <button
                onClick={() => onNavigate("homepage")}
                className="w-full flex items-center px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4 mr-3" />
                Logout
              </button>
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Welcome back, Green Bangalore Foundation!</h1>
                <p className="text-gray-600 mt-1">Manage your volunteering events and connect with students</p>
              </div>
              <Button
                onClick={() => setActiveTab("create-event")}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create New Event
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Events Posted</CardTitle>
                <Calendar className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">8</div>
                <p className="text-xs text-gray-500 mt-1">+2 this month</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Volunteer Sign-Ups</CardTitle>
                <Users className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">47</div>
                <p className="text-xs text-gray-500 mt-1">+12 this week</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Service Hours</CardTitle>
                <Clock className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">156h</div>
                <p className="text-xs text-gray-500 mt-1">Logged by volunteers</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Events</CardTitle>
                <Activity className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">3</div>
                <p className="text-xs text-gray-500 mt-1">Currently accepting applications</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Volunteer Sign-ups */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-green-600" />
                  Recent Volunteer Sign-ups
                </CardTitle>
                <CardDescription>Latest students who applied to your events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentSignups.map((signup) => (
                    <div key={signup.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-blue-600">
                            {signup.studentName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{signup.studentName}</p>
                          <p className="text-sm text-gray-600">{signup.eventTitle}</p>
                          <p className="text-xs text-gray-500">{signup.school}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {signup.status}
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1">{signup.signupDate}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 bg-transparent"
                  onClick={() => setActiveTab("view-applicants")}
                >
                  View All Applicants
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Upcoming Events
                </CardTitle>
                <CardDescription>Your scheduled volunteering opportunities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{event.title}</h3>
                        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                          {event.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{event.date}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {event.signups}/{event.maxParticipants} signed up
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedEventId(event.id)
                              setActiveTab("edit-event")
                            }}
                          >
                            <Edit className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedEventId(event.id)
                              setActiveTab("view-event")
                            }}
                          >
                            <Eye className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 bg-transparent"
                  onClick={() => setActiveTab("manage-events")}
                >
                  Manage All Events
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mt-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                Quick Actions
              </CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center gap-2 bg-transparent"
                  onClick={() => setActiveTab("create-event")}
                >
                  <Plus className="h-5 w-5" />
                  <span>Create New Event</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center gap-2 bg-transparent"
                  onClick={() => setActiveTab("view-applicants")}
                >
                  <Users className="h-5 w-5" />
                  <span>Review Applications</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center gap-2 bg-transparent"
                  onClick={() => setActiveTab("profile-settings")}
                >
                  <Building2 className="h-5 w-5" />
                  <span>Update Profile</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
