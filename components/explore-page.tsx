"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Search,
  Map,
  Grid3X3,
  Heart,
  Users,
  Leaf,
  BookOpen,
  Utensils,
  Globe,
  Hash,
} from "lucide-react"
import { MapView } from "./map-view"

const ngoProfiles = {
  "Green Bangalore Foundation": {
    name: "Green Bangalore Foundation",
    tagline: "Growing a Greener Tomorrow",
    mission:
      "Dedicated to restoring urban biodiversity and creating sustainable green spaces across Bangalore. We believe in community-driven environmental conservation that makes a lasting impact on our city's ecosystem.",
    location: "Cubbon Park Area, Bangalore",
    email: "contact@greenbangalore.org",
    website: "www.greenbangalore.org",
    social: "@GreenBangalore",
  },
  "Teach Forward": {
    name: "Teach Forward",
    tagline: "Education for Every Child",
    mission:
      "Bridging the educational gap by providing quality tutoring and mentorship to under-resourced students. We empower young minds through personalized learning and academic support programs.",
    location: "Indiranagar, Bangalore",
    email: "hello@teachforward.in",
    website: "www.teachforward.in",
    social: "@TeachForwardBLR",
  },
  CARE: {
    name: "CARE (Compassionate Animal Rescue Enterprise)",
    tagline: "Every Animal Deserves Love",
    mission:
      "Rescuing, rehabilitating, and rehoming abandoned animals across Bangalore. We provide medical care, shelter, and work tirelessly to create a compassionate community for all animals.",
    location: "Koramangala, Bangalore",
    email: "rescue@carebangalore.org",
    website: "www.carebangalore.org",
    social: "@CAREBangalore",
  },
  "AgeWell Foundation": {
    name: "AgeWell Foundation",
    tagline: "Dignity and Joy in Golden Years",
    mission:
      "Supporting the mental and physical well-being of senior citizens through engaging activities, healthcare support, and community building. We believe every elder deserves respect and companionship.",
    location: "Jayanagar, Bangalore",
    email: "care@agewell.org.in",
    website: "www.agewell.org.in",
    social: "@AgeWellBLR",
  },
  "Bangalore Food Bank": {
    name: "Bangalore Food Bank",
    tagline: "Fighting Hunger, Building Hope",
    mission:
      "Addressing food insecurity by rescuing surplus food and distributing nutritious meals to those in need. We work to eliminate hunger while reducing food waste in our community.",
    location: "MG Road Area, Bangalore",
    email: "info@bangalorefoodbank.org",
    website: "www.bangalorefoodbank.org",
    social: "@BLRFoodBank",
  },
  "Youth for Change": {
    name: "Youth for Change",
    tagline: "Art for Awareness, Change for Tomorrow",
    mission:
      "Empowering young artists to create meaningful social impact through public art and awareness campaigns. We use creativity to address mental health and community wellness challenges.",
    location: "Church Street, Bangalore",
    email: "create@youthforchange.in",
    website: "www.youthforchange.in",
    social: "@YouthForChangeBLR",
  },
}

const volunteerEvents = [
  {
    id: 1,
    title: "Tree Planting at Cubbon Park",
    ngo: "Green Bangalore Foundation",
    date: "2025-02-15",
    time: "07:00 AM - 11:00 AM",
    location: "Cubbon Park, Bangalore",
    coordinates: { lat: 12.9716, lng: 77.5946 },
    casHours: 4,
    strand: "Service",
    cause: "Environment",
    description:
      "Join us for a tree planting drive to restore urban biodiversity and create green spaces in the heart of Bangalore.",
    requirements: "Bring water bottle, wear comfortable clothes and closed shoes",
    capacity: "25 volunteers needed",
    applied: false,
  },
  {
    id: 2,
    title: "Tutoring in Indiranagar",
    ngo: "Teach Forward",
    date: "2025-02-17",
    time: "02:00 PM - 05:00 PM",
    location: "Indiranagar Learning Center, Bangalore",
    coordinates: { lat: 12.9719, lng: 77.6412 },
    casHours: 3,
    strand: "Service",
    cause: "Education",
    description:
      "Help under-resourced students with after-school tutoring in math, science, and English to improve their academic performance.",
    requirements: "Basic knowledge of school subjects, patient with children",
    capacity: "10 volunteers needed",
    applied: false,
  },
  {
    id: 3,
    title: "Animal Shelter Volunteering",
    ngo: "CARE",
    date: "2025-02-20",
    time: "09:00 AM - 01:00 PM",
    location: "CARE Animal Shelter, Koramangala",
    coordinates: { lat: 12.9352, lng: 77.6245 },
    casHours: 4,
    strand: "Service",
    cause: "Animal Welfare",
    description:
      "Help rescue and rehabilitate abandoned animals by feeding, cleaning, and providing companionship to dogs and cats.",
    requirements: "Comfortable with animals, wear old clothes, closed-toe shoes required",
    capacity: "15 volunteers needed",
    applied: true,
  },
  {
    id: 4,
    title: "Senior Citizen Activity Day",
    ngo: "AgeWell Foundation",
    date: "2025-02-22",
    time: "10:00 AM - 02:00 PM",
    location: "AgeWell Center, Jayanagar",
    coordinates: { lat: 12.9279, lng: 77.5937 },
    casHours: 4,
    strand: "Service",
    cause: "Elderly Care",
    description:
      "Support the dignity and mental well-being of senior citizens through games, crafts, and storytelling activities.",
    requirements: "Patient and friendly demeanor, background check required",
    capacity: "12 volunteers needed",
    applied: false,
  },
  {
    id: 5,
    title: "Community Kitchen Volunteering",
    ngo: "Bangalore Food Bank",
    date: "2025-02-24",
    time: "11:00 AM - 02:00 PM",
    location: "Community Kitchen, MG Road",
    coordinates: { lat: 12.9716, lng: 77.6197 },
    casHours: 3,
    strand: "Service",
    cause: "Hunger Relief",
    description:
      "Ensure food access and reduce waste by helping prepare and distribute meals to those in need through our community kitchen.",
    requirements: "Food handling hygiene awareness, wear apron and hair covering",
    capacity: "20 volunteers needed",
    applied: false,
  },
  {
    id: 6,
    title: "Public Art for Awareness",
    ngo: "Youth for Change",
    date: "2025-02-26",
    time: "09:00 AM - 12:00 PM",
    location: "Church Street, Bangalore",
    coordinates: { lat: 12.9716, lng: 77.6099 },
    casHours: 3,
    strand: "Creativity",
    cause: "Health",
    description:
      "Create awareness murals about mental health and community wellness to inspire positive change in public spaces.",
    requirements: "Basic art skills helpful but not required, bring creativity and enthusiasm",
    capacity: "8 volunteers needed",
    applied: false,
  },
]

const causeIcons = {
  Environment: Leaf,
  Education: BookOpen,
  "Animal Welfare": Heart,
  Health: Users,
  "Elderly Care": Users,
  "Hunger Relief": Utensils,
}

interface ExplorePageProps {
  onBack: () => void
}

export function ExplorePage({ onBack }: ExplorePageProps) {
  const [view, setView] = useState<"cards" | "map">("cards")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCause, setSelectedCause] = useState<string>("all")
  const [appliedEvents, setAppliedEvents] = useState<number[]>([3])
  const [selectedEvent, setSelectedEvent] = useState<(typeof volunteerEvents)[0] | null>(null)
  const [selectedNgoProfile, setSelectedNgoProfile] = useState<string | null>(null)
  const [selectedNgo, setSelectedNgo] = useState<string>("all")
  const [selectedDate, setSelectedDate] = useState<string>("all")
  const [selectedArea, setSelectedArea] = useState<string>("all")

  const filteredEvents = volunteerEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.ngo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCause = selectedCause === "all" || event.cause === selectedCause
    const matchesNgo = selectedNgo === "all" || event.ngo === selectedNgo
    const matchesDate = selectedDate === "all" || event.date === selectedDate
    const matchesArea = selectedArea === "all" || event.location.toLowerCase().includes(selectedArea.toLowerCase())

    return matchesSearch && matchesCause && matchesNgo && matchesDate && matchesArea
  })

  const handleApply = (eventId: number) => {
    setAppliedEvents((prev) => [...prev, eventId])
  }

  const handleShowDetails = (event: (typeof volunteerEvents)[0]) => {
    setSelectedEvent(event)
  }

  const handleShowNgoProfile = (ngoName: string) => {
    setSelectedNgoProfile(ngoName)
  }

  const uniqueNgos = Array.from(new Set(volunteerEvents.map((event) => event.ngo))).sort()

  // Show NGO profile if an NGO is selected
  if (selectedNgoProfile && ngoProfiles[selectedNgoProfile as keyof typeof ngoProfiles]) {
    const ngoProfile = ngoProfiles[selectedNgoProfile as keyof typeof ngoProfiles]
    const ngoEvents = volunteerEvents.filter((event) => event.ngo === selectedNgoProfile)

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Button
            variant="default"
            onClick={() => setSelectedNgoProfile(null)}
            className="mb-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Explore
          </Button>

          {/* NGO Profile Header */}
          <Card className="mb-8">
            <CardHeader className="pb-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-3xl mb-2">{ngoProfile.name}</CardTitle>
                  <p className="text-xl text-blue-600 font-medium mb-4">{ngoProfile.tagline}</p>
                  <p className="text-gray-700 leading-relaxed mb-4">{ngoProfile.mission}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>{ngoProfile.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-500" />
                      <span>{ngoProfile.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-gray-500" />
                      <span className="text-blue-600">{ngoProfile.website}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Hash className="h-4 w-4 text-gray-500" />
                      <span className="text-blue-600">{ngoProfile.social}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Upcoming Events Section */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Events by {ngoProfile.name}</h2>

            {ngoEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ngoEvents.map((event) => {
                  const CauseIcon = causeIcons[event.cause as keyof typeof causeIcons] || Users
                  const isApplied = appliedEvents.includes(event.id)

                  return (
                    <Card key={event.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <CardTitle className="text-lg">{event.title}</CardTitle>
                          <Badge variant="secondary">{event.casHours}h</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Calendar className="h-4 w-4" />
                            {event.date}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Clock className="h-4 w-4" />
                            {event.time}
                          </div>
                        </div>

                        <div className="flex gap-2 mb-4">
                          <Badge variant="outline">{event.strand}</Badge>
                          <Badge variant="outline">{event.cause}</Badge>
                        </div>

                        <div className="flex gap-2">
                          <Button className="flex-1" disabled={isApplied} onClick={() => handleApply(event.id)}>
                            {isApplied ? "Applied" : "Apply"}
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleShowDetails(event)}>
                            Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <p className="text-gray-500">No upcoming events from this NGO at the moment.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Show event details if an event is selected
  if (selectedEvent) {
    const CauseIcon = causeIcons[selectedEvent.cause as keyof typeof causeIcons] || Users
    const isApplied = appliedEvents.includes(selectedEvent.id)

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button
            variant="default"
            onClick={() => setSelectedEvent(null)}
            className="mb-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Explore
          </Button>

          {/* Event Details Card */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <CardTitle className="text-2xl mb-2">{selectedEvent.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2 text-lg">
                    <CauseIcon className="h-5 w-5" />
                    <button
                      className="text-blue-600 hover:underline font-medium"
                      onClick={() => handleShowNgoProfile(selectedEvent.ngo)}
                    >
                      {selectedEvent.ngo}
                    </button>
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="text-lg px-3 py-1">
                  {selectedEvent.casHours}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {/* Full Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">About This Opportunity</h3>
                <p className="text-gray-700 leading-relaxed">{selectedEvent.description}</p>
              </div>

              {/* Event Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium">Date</p>
                      <p className="text-gray-600">{selectedEvent.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium">Time</p>
                      <p className="text-gray-600">{selectedEvent.time}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-gray-600">{selectedEvent.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium">Capacity</p>
                      <p className="text-gray-600">{selectedEvent.capacity}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Requirements */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Requirements</h3>
                <p className="text-gray-700">{selectedEvent.requirements}</p>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Tags</h3>
                <div className="flex gap-2">
                  <Badge variant="outline">{selectedEvent.strand}</Badge>
                  <Badge variant="outline">{selectedEvent.cause}</Badge>
                </div>
              </div>

              {/* Apply Button */}
              <div className="flex gap-4">
                <Button
                  className="flex-1 max-w-xs"
                  size="lg"
                  disabled={isApplied}
                  onClick={() => handleApply(selectedEvent.id)}
                >
                  {isApplied ? "Applied" : "Apply Now"}
                </Button>
                <Button variant="outline" size="lg">
                  Share Event
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Original explore page view
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-4 md:mb-6">
          <Button
            variant="default"
            onClick={onBack}
            className="mb-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">
            <h1 className="font-bold text-gray-900 mb-2 text-4xl">Explore Opportunities</h1>
            <p className="text-base md:text-lg text-gray-600 font-normal">
              Discover volunteering events that match your interests{" "}
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="mb-4 md:mb-6">
          <CardContent className="pt-4 md:pt-6 p-4 md:p-6">
            <div className="flex flex-col lg:flex-row gap-3 w-full">
              <div className="flex-[3]">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search events, NGOs, or keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 rounded-xl pb-0 pr-0"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 flex-[2]">
                <Select value={selectedDate} onValueChange={setSelectedDate}>
                  <SelectTrigger className="w-full rounded-xl">
                    <SelectValue placeholder="Dates" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Dates</SelectItem>
                    <SelectItem value="2025-02-15">Feb 15, 2025</SelectItem>
                    <SelectItem value="2025-02-17">Feb 17, 2025</SelectItem>
                    <SelectItem value="2025-02-20">Feb 20, 2025</SelectItem>
                    <SelectItem value="2025-02-22">Feb 22, 2025</SelectItem>
                    <SelectItem value="2025-02-24">Feb 24, 2025</SelectItem>
                    <SelectItem value="2025-02-26">Feb 26, 2025</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedArea} onValueChange={setSelectedArea}>
                  <SelectTrigger className="w-full rounded-xl">
                    <SelectValue placeholder="Areas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Areas</SelectItem>
                    <SelectItem value="cubbon park">Cubbon Park</SelectItem>
                    <SelectItem value="indiranagar">Indiranagar</SelectItem>
                    <SelectItem value="koramangala">Koramangala</SelectItem>
                    <SelectItem value="jayanagar">Jayanagar</SelectItem>
                    <SelectItem value="mg road">MG Road</SelectItem>
                    <SelectItem value="church street">Church Street</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedCause} onValueChange={setSelectedCause}>
                  <SelectTrigger className="w-full rounded-xl">
                    <SelectValue placeholder="Causes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Causes</SelectItem>
                    <SelectItem value="Environment">Environment</SelectItem>
                    <SelectItem value="Education">Education</SelectItem>
                    <SelectItem value="Animal Welfare">Animal Welfare</SelectItem>
                    <SelectItem value="Health">Health</SelectItem>
                    <SelectItem value="Elderly Care">Elderly Care</SelectItem>
                    <SelectItem value="Hunger Relief">Hunger Relief</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedNgo} onValueChange={setSelectedNgo}>
                  <SelectTrigger className="w-full rounded-xl">
                    <SelectValue placeholder="NGOs" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All NGOs</SelectItem>
                    {uniqueNgos.map((ngo) => (
                      <SelectItem key={ngo} value={ngo}>
                        {ngo}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* View Toggle */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6 gap-4">
          <div className="flex items-center gap-2">
            <Button variant={view === "cards" ? "default" : "outline"} size="sm" onClick={() => setView("cards")}>
              <Grid3X3 className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Card View</span>
              <span className="sm:hidden">Cards</span>
            </Button>
            <Button variant={view === "map" ? "default" : "outline"} size="sm" onClick={() => setView("map")}>
              <Map className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Map View</span>
              <span className="sm:hidden">Map</span>
            </Button>
          </div>
          <p className="text-sm text-gray-600">{filteredEvents.length} opportunities found</p>
        </div>

        {/* Content */}
        {view === "cards" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
            {filteredEvents.map((event) => {
              const CauseIcon = causeIcons[event.cause as keyof typeof causeIcons] || Users
              const isApplied = appliedEvents.includes(event.id)

              return (
                <Card key={event.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="p-4 md:p-6">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <CardTitle className="text-base md:text-lg flex-1 min-w-0 truncate">{event.title}</CardTitle>
                      <Badge variant="secondary" className="text-xs flex-shrink-0">
                        {event.casHours}h
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-2 text-sm">
                      <CauseIcon className="h-4 w-4 flex-shrink-0" />
                      <span className="truncate">{event.ngo}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 md:p-6 pt-0">
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{event.description}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate">{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate">{event.location}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <div className="flex gap-1 flex-wrap">
                        <Badge variant="outline" className="text-xs">
                          {event.strand}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {event.cause}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button className="flex-1 text-sm" disabled={isApplied} onClick={() => handleApply(event.id)}>
                        {isApplied ? "Applied" : "Apply"}
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleShowDetails(event)} className="text-sm">
                        Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <MapView events={filteredEvents} appliedEvents={appliedEvents} onApply={handleApply} />
        )}
      </div>
    </div>
  )
}
