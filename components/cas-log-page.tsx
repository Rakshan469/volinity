"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Clock, MapPin, Award, Download, Search, ChevronUp, FileText, Eye } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"

interface CASLogPageProps {
  onBack: () => void
}

const volunteeringActivities = [
  {
    id: 1,
    title: "Ulsoor Lake Cleanup Drive",
    organization: "Bangalore Environment Trust",
    date: "2025-01-15",
    time: "09:00 AM - 01:00 PM",
    location: "Ulsoor Lake, Bangalore",
    hours: 4,
    status: "Completed",
    reflected: true,
    certified: true,
    category: "Environment",
    icon: "🌊",
    notes: "Collected over 50kg of plastic waste and debris from Ulsoor Lake area.",
    reflection: "This experience opened my eyes to the impact of plastic pollution on Bangalore's water bodies...",
  },
  {
    id: 2,
    title: "Food Distribution Drive",
    organization: "Akshaya Patra Foundation",
    date: "2025-01-08",
    time: "10:00 AM - 03:00 PM",
    location: "Whitefield, Bangalore",
    hours: 5,
    status: "Completed",
    reflected: true,
    certified: true,
    category: "Community",
    icon: "🍎",
    notes: "Sorted and packed food donations for 200+ families in Whitefield area.",
    reflection: "Working with Akshaya Patra taught me about food insecurity in urban Bangalore...",
  },
  {
    id: 3,
    title: "Animal Shelter Assistant",
    organization: "CUPA (Compassion Unlimited Plus Action)",
    date: "2025-01-12",
    time: "02:00 PM - 06:00 PM",
    location: "Hebbal, Bangalore",
    hours: 4,
    status: "Completed",
    reflected: false,
    certified: true,
    category: "Animal Welfare",
    icon: "🐾",
    notes: "Helped with feeding, cleaning, and socializing rescue animals at CUPA shelter.",
    reflection: null,
    reflectionDue: "2025-01-19",
  },
  {
    id: 4,
    title: "Community Garden Project",
    organization: "Hasiru Dala",
    date: "2025-01-20",
    time: "08:00 AM - 12:00 PM",
    location: "Indiranagar, Bangalore",
    hours: 4,
    status: "Completed",
    reflected: false,
    certified: false,
    category: "Environment",
    icon: "🪴",
    notes: "Planted vegetables and maintained garden beds in Indiranagar community space.",
    reflection: null,
    reflectionDue: "2025-01-27",
  },
  {
    id: 5,
    title: "Elderly Care Visit",
    organization: "Nightingales Medical Trust",
    date: "2025-01-25",
    time: "03:00 PM - 05:00 PM",
    location: "Koramangala, Bangalore",
    hours: 2,
    status: "Completed",
    reflected: true,
    certified: false,
    category: "Community",
    icon: "❤️",
    notes: "Spent time with elderly residents at Nightingales, played games and shared stories.",
    reflection:
      "The wisdom and life experiences shared by the elderly residents in Koramangala were truly inspiring...",
  },
]

export function CASLogPage({ onBack }: CASLogPageProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("All Activities")
  const [sortBy, setSortBy] = useState("Newest")
  const [expandedCard, setExpandedCard] = useState<number | null>(null)

  const totalHours = 17

  const getProgressMessage = (hours: number) => {
    if (hours < 25) return "Great start!"
    if (hours <= 40) return "Well on your way!"
    return "CAS Goal Achieved!"
  }

  const getProgressColor = (hours: number) => {
    if (hours < 25) return "text-blue-600"
    if (hours <= 40) return "text-orange-600"
    return "text-green-600"
  }

  const filteredActivities = volunteeringActivities.filter((activity) => {
    const matchesSearch =
      activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.location.toLowerCase().includes(searchTerm.toLowerCase())

    let matchesFilter = true
    switch (filterType) {
      case "Certified Only":
        matchesFilter = activity.certified
        break
      case "Reflected Only":
        matchesFilter = activity.reflected
        break
      case "Missing Reflections":
        matchesFilter = !activity.reflected && activity.status === "Completed"
        break
      default:
        matchesFilter = true
    }

    return matchesSearch && matchesFilter
  })

  const sortedActivities = [...filteredActivities].sort((a, b) => {
    switch (sortBy) {
      case "Oldest":
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      case "CAS Hours":
        return b.hours - a.hours
      default: // Newest
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })

  const isReflectionDueSoon = (activity: any) => {
    if (!activity.reflectionDue || activity.reflected) return false
    const dueDate = new Date(activity.reflectionDue)
    const today = new Date()
    const diffTime = dueDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays <= 7 && diffDays >= 0
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-2 sm:p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button
            variant="default"
            onClick={onBack}
            className="mb-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Volunteering History</h1>
            <p className="text-lg text-gray-600">View, track, and export your completed volunteering activities</p>
          </div>
        </div>

        {/* Progress Section */}
        <Card className="mb-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Volunteering Progress</span>
              <Badge className={`${getProgressColor(totalHours)} bg-transparent border-current`}>
                {getProgressMessage(totalHours)}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">{totalHours} hours</span>
                <span className="text-sm text-gray-500">Goal: 50 hours</span>
              </div>
              <Progress value={(totalHours / 50) * 100} className="h-3" />
              <p className="text-sm text-gray-600">
                {totalHours >= 50
                  ? "Congratulations! You've achieved your CAS goal!"
                  : `${50 - totalHours} hours remaining to reach your CAS goal`}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{totalHours}h</div>
              <Badge className={`mt-2 ${getProgressColor(totalHours)} bg-transparent border-current`}>
                {getProgressMessage(totalHours)}
              </Badge>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Activities Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {volunteeringActivities.filter((a) => a.status === "Completed").length}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {volunteeringActivities.filter((a) => !a.reflected && a.status === "Completed").length} pending
                reflections
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="mb-4 sm:mb-6">
          <div className="flex flex-col gap-4 items-start">
            <div className="flex flex-wrap gap-2 w-full overflow-x-auto pb-2">
              <Button
                variant={filterType === "All Activities" ? "default" : "outline"}
                onClick={() => setFilterType("All Activities")}
                size="sm"
                className="whitespace-nowrap"
              >
                All Activities
              </Button>
              <Button
                variant={filterType === "Certified Only" ? "default" : "outline"}
                onClick={() => setFilterType("Certified Only")}
                size="sm"
                title="Shows activities verified by NGO"
                className="whitespace-nowrap"
              >
                Certified
              </Button>
              <Button
                variant={filterType === "Reflected Only" ? "default" : "outline"}
                onClick={() => setFilterType("Reflected Only")}
                size="sm"
                title="Shows activities with completed reflections"
                className="whitespace-nowrap"
              >
                Reflected
              </Button>
              <Button
                variant={filterType === "Missing Reflections" ? "default" : "outline"}
                onClick={() => setFilterType("Missing Reflections")}
                size="sm"
                title="Shows completed activities without reflections"
                className="whitespace-nowrap"
              >
                Missing Reflections
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 w-full">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search activities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full"
                />
              </div>
              <div className="flex gap-2">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Newest">Newest</SelectItem>
                    <SelectItem value="Oldest">Oldest</SelectItem>
                    <SelectItem value="CAS Hours">CAS Hours</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm" className="whitespace-nowrap bg-transparent">
                  <Download className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Export</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Activities List */}
        <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Activity History
            </CardTitle>
            <CardDescription>{sortedActivities.length} activities found</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sortedActivities.map((activity) => (
              <div
                key={activity.id}
                className="border rounded-xl p-4 sm:p-6 hover:bg-gray-50/50 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl sm:text-2xl">{activity.icon}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-gray-900 text-base sm:text-lg truncate">{activity.title}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 truncate">{activity.organization}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 sm:gap-2 flex-wrap">
                    <Badge variant="default" className="bg-green-100 text-green-800 text-xs">
                      Completed
                    </Badge>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
                      {activity.hours}h
                    </Badge>
                    {activity.certified && (
                      <Badge
                        variant="default"
                        className="bg-yellow-100 text-yellow-800 text-xs"
                        title="Verified by NGO"
                      >
                        <Award className="h-3 w-3 mr-1" />
                        <span className="hidden sm:inline">Certified</span>
                      </Badge>
                    )}
                    {activity.reflected ? (
                      <Badge
                        variant="default"
                        className="bg-purple-100 text-purple-800 text-xs"
                        title="Reflection completed"
                      >
                        <FileText className="h-3 w-3 mr-1" />
                        <span className="hidden sm:inline">Reflected</span>
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="text-orange-600 border-orange-300 text-xs"
                        title="Reflection pending"
                      >
                        <span className="hidden sm:inline">Pending Reflection</span>
                        <span className="sm:hidden">Pending</span>
                      </Badge>
                    )}
                    {isReflectionDueSoon(activity) && (
                      <Badge variant="destructive" className="animate-pulse text-xs">
                        Due Soon
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-xs sm:text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="truncate">
                      {new Date(activity.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="truncate">{activity.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="truncate">{activity.location}</span>
                  </div>
                </div>

                {expandedCard === activity.id && (
                  <div className="mt-4 p-3 sm:p-4 bg-gray-50 rounded-lg space-y-3 animate-in slide-in-from-top-2 duration-200">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1 text-sm sm:text-base">Activity Notes</h4>
                      <p className="text-xs sm:text-sm text-gray-600">{activity.notes}</p>
                    </div>
                    {activity.reflection && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1 text-sm sm:text-base">Reflection</h4>
                        <p className="text-xs sm:text-sm text-gray-600">{activity.reflection}</p>
                      </div>
                    )}
                    {!activity.reflected && activity.reflectionDue && (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                        <p className="text-xs sm:text-sm text-orange-800">
                          <strong>Reflection Due:</strong> {new Date(activity.reflectionDue).toLocaleDateString()}
                          {isReflectionDueSoon(activity) && " (Due Soon!)"}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-4 gap-3">
                  <Badge variant="outline" className="text-gray-600 text-xs w-fit">
                    {activity.category}
                  </Badge>
                  <div className="flex gap-2 flex-wrap">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setExpandedCard(expandedCard === activity.id ? null : activity.id)}
                      className="text-xs"
                    >
                      {expandedCard === activity.id ? (
                        <>
                          <ChevronUp className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                          <span className="hidden sm:inline">Hide Details</span>
                          <span className="sm:hidden">Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                          <span className="hidden sm:inline">View Details</span>
                          <span className="sm:hidden">View</span>
                        </>
                      )}
                    </Button>
                    {!activity.reflected && (
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-xs">
                        <span className="hidden sm:inline">Write Reflection</span>
                        <span className="sm:hidden">Reflect</span>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {sortedActivities.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📋</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No activities found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
