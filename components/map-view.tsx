"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Heart, Users, Leaf, BookOpen } from "lucide-react"

interface Event {
  id: number
  title: string
  ngo: string
  date: string
  time: string
  location: string
  coordinates: { lat: number; lng: number }
  casHours: number
  strand: string
  cause: string
  description: string
  requirements: string
  capacity: string
  applied: boolean
}

interface MapViewProps {
  events: Event[]
  appliedEvents: number[]
  onApply: (eventId: number) => void
}

const causeIcons = {
  Environment: Leaf,
  Education: BookOpen,
  "Animal Welfare": Heart,
  Health: Users,
  "Elderly Care": Users,
}

export function MapView({ events, appliedEvents, onApply }: MapViewProps) {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)

  // Mock map implementation - in a real app, you'd use Google Maps API or Leaflet
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 h-[400px] md:h-[600px]">
      {/* Map Container */}
      <div className="lg:col-span-2 bg-white rounded-lg border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center p-4">
          <div className="text-center">
            <MapPin className="h-12 w-12 md:h-16 md:w-16 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-2">Interactive Map</h3>
            <p className="text-sm md:text-base text-gray-500 mb-4">Map integration with Google Maps API</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4 max-w-md mx-auto">
              {events.slice(0, 6).map((event, index) => {
                const CauseIcon = causeIcons[event.cause as keyof typeof causeIcons] || Users
                return (
                  <button
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className={`p-2 md:p-3 rounded-lg border-2 transition-all hover:scale-105 ${
                      selectedEvent?.id === event.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <CauseIcon className="h-4 w-4 md:h-6 md:w-6 mx-auto mb-1 md:mb-2 text-blue-600" />
                    <p className="text-xs font-medium text-gray-700 truncate">{event.title}</p>
                    <p className="text-xs text-gray-500">{event.casHours}h CAS</p>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Event Details Panel */}
      <div className="space-y-3 md:space-y-4">
        {selectedEvent ? (
          <Card>
            <CardHeader className="p-4 md:p-6">
              <div className="flex justify-between items-start mb-2 gap-2">
                <CardTitle className="text-base md:text-lg flex-1 min-w-0">{selectedEvent.title}</CardTitle>
                <Badge variant="secondary" className="text-xs flex-shrink-0">
                  {selectedEvent.casHours}h CAS
                </Badge>
              </div>
              <CardDescription className="flex items-center gap-2 text-sm">
                {(() => {
                  const CauseIcon = causeIcons[selectedEvent.cause as keyof typeof causeIcons] || Users
                  return <CauseIcon className="h-4 w-4 flex-shrink-0" />
                })()}
                <span className="truncate">{selectedEvent.ngo}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 md:space-y-4 p-4 md:p-6 pt-0">
              <p className="text-sm text-gray-600 leading-relaxed">{selectedEvent.description}</p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4 flex-shrink-0" />
                  <span>{selectedEvent.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Clock className="h-4 w-4 flex-shrink-0" />
                  <span>{selectedEvent.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin className="h-4 w-4 flex-shrink-0" />
                  <span className="break-words">{selectedEvent.location}</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Requirements:</p>
                <p className="text-sm text-gray-600 leading-relaxed">{selectedEvent.requirements}</p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Capacity:</p>
                <p className="text-sm text-gray-600">{selectedEvent.capacity}</p>
              </div>

              <div className="flex flex-wrap gap-1 md:gap-2">
                <Badge variant="outline" className="text-xs">
                  {selectedEvent.strand}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {selectedEvent.cause}
                </Badge>
              </div>

              <Button
                className="w-full text-sm md:text-base"
                disabled={appliedEvents.includes(selectedEvent.id)}
                onClick={() => onApply(selectedEvent.id)}
              >
                {appliedEvents.includes(selectedEvent.id) ? "Applied" : "Apply Now"}
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="pt-4 md:pt-6 text-center p-4 md:p-6">
              <MapPin className="h-10 w-10 md:h-12 md:w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-700 mb-2 text-sm md:text-base">Select an Event</h3>
              <p className="text-xs md:text-sm text-gray-500">Click on a pin on the map to view event details</p>
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <Card>
          <CardHeader className="p-4 md:p-6">
            <CardTitle className="text-base md:text-lg">Map Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 md:space-y-3 p-4 md:p-6 pt-0">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total Events</span>
              <span className="font-semibold text-sm">{events.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Available Hours</span>
              <span className="font-semibold text-sm">{events.reduce((sum, event) => sum + event.casHours, 0)}h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Applied Events</span>
              <span className="font-semibold text-sm">{appliedEvents.length}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
