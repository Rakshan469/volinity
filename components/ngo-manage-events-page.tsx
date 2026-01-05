"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  Search,
  Calendar,
  MapPin,
  Users,
  Clock,
  Edit,
  Eye,
  MoreHorizontal,
  Filter,
  Plus,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface NGOManageEventsPageProps {
  onBack: () => void
  onViewApplicants: (eventId: number) => void
}

const mockEvents = [
  {
    id: 1,
    title: "Tree Planting Drive",
    description: "Join us for a community tree planting initiative at Cubbon Park",
    date: "2025-02-15",
    time: "09:00 AM",
    location: "Cubbon Park, Bangalore",
    casHours: 4,
    maxParticipants: 25,
    currentSignups: 12,
    status: "Active",
    tags: ["Environment", "Community Service"],
    createdDate: "2025-01-10",
  },
  {
    id: 2,
    title: "Community Garden Project",
    description: "Help maintain and develop our community garden space",
    date: "2025-02-20",
    time: "02:00 PM",
    location: "Indiranagar Community Center",
    casHours: 3,
    maxParticipants: 15,
    currentSignups: 8,
    status: "Active",
    tags: ["Environment", "Education"],
    createdDate: "2025-01-12",
  },
  {
    id: 3,
    title: "Beach Cleanup Drive",
    description: "Environmental cleanup activity at the local beach",
    date: "2025-01-15",
    time: "08:00 AM",
    location: "Marina Beach",
    casHours: 5,
    maxParticipants: 30,
    currentSignups: 25,
    status: "Completed",
    tags: ["Environment"],
    createdDate: "2024-12-20",
  },
  {
    id: 4,
    title: "Senior Care Visit",
    description: "Spend time with elderly residents at the care home",
    date: "2025-03-01",
    time: "10:00 AM",
    location: "Sunshine Senior Care",
    casHours: 3,
    maxParticipants: 10,
    currentSignups: 3,
    status: "Draft",
    tags: ["Elderly Care", "Community Service"],
    createdDate: "2025-01-18",
  },
]

export function NGOManageEventsPage({ onBack, onViewApplicants }: NGOManageEventsPageProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [events, setEvents] = useState(mockEvents)
  const [editingEventId, setEditingEventId] = useState<number | null>(null)
  const [viewingEventId, setViewingEventId] = useState<number | null>(null)

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || event.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleStatusChange = (eventId: number, newStatus: string) => {
    setEvents(events.map((event) => (event.id === eventId ? { ...event, status: newStatus } : event)))
  }

  const handleEditEvent = (eventId: number) => {
    setEditingEventId(eventId)
  }

  const handleViewEvent = (eventId: number) => {
    setViewingEventId(eventId)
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
            <p className="text-sm text-gray-600 mt-1">NGO Dashboard</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={onBack} className="p-2">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Manage Events</h1>
                  <p className="text-gray-600">View and manage all your volunteering events</p>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                <Plus className="h-4 w-4 mr-2" />
                Create New Event
              </Button>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-blue-600">{events.length}</div>
                  <p className="text-sm text-gray-600">Total Events</p>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">
                    {events.filter((e) => e.status === "Active").length}
                  </div>
                  <p className="text-sm text-gray-600">Active Events</p>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-purple-600">
                    {events.reduce((sum, event) => sum + event.currentSignups, 0)}
                  </div>
                  <p className="text-sm text-gray-600">Total Sign-ups</p>
                </CardContent>
              </Card>
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-orange-600">
                    {events.filter((e) => e.status === "Completed").length}
                  </div>
                  <p className="text-sm text-gray-600">Completed</p>
                </CardContent>
              </Card>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search events by title or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 bg-white/80 backdrop-blur-sm"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48 h-12 bg-white/80 backdrop-blur-sm">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Events List */}
          <div className="space-y-4">
            {filteredEvents.map((event) => (
              <Card
                key={event.id}
                className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-200"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-1">{event.title}</h3>
                          <p className="text-gray-600 text-sm mb-2 line-clamp-2">{event.description}</p>
                        </div>
                        <Badge variant="secondary" className={`ml-4 ${getStatusColor(event.status)}`}>
                          {event.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span>
                            {event.currentSignups}
                            {event.maxParticipants && `/${event.maxParticipants}`} signed up
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-3">
                        {event.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        <Badge variant="outline" className="text-xs">
                          {event.casHours}h Service
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:w-32">
                      <Button size="sm" variant="outline" onClick={() => onViewApplicants(event.id)} className="w-full">
                        <Eye className="h-3 w-3 mr-1" />
                        View ({event.currentSignups})
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() => handleEditEvent(event.id)}
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="sm" variant="outline" className="w-full bg-transparent">
                            <MoreHorizontal className="h-3 w-3 mr-1" />
                            More
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleStatusChange(event.id, "Active")}>
                            Mark as Active
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusChange(event.id, "Inactive")}>
                            Deactivate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleStatusChange(event.id, "Completed")}>
                            Mark as Completed
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Delete Event</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No events found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm || statusFilter !== "all"
                    ? "Try adjusting your search or filter criteria."
                    : "You haven't created any events yet. Create your first event to get started!"}
                </p>
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Event
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
