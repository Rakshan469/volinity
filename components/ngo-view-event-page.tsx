"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, MapPin, Users, Clock, Edit, UserCheck, Tag } from "lucide-react"

interface NGOViewEventPageProps {
  eventId: number | null
  onBack: () => void
  onEdit: (eventId: number) => void
}

const mockEventData = {
  1: {
    id: 1,
    title: "Tree Planting Drive",
    description:
      "Join us for a community tree planting initiative at Cubbon Park. We'll be planting native trees to help restore the local ecosystem and improve air quality. All equipment will be provided, and refreshments will be available.",
    date: "2025-02-15",
    time: "09:00 AM",
    location: "Cubbon Park, Bangalore",
    address: "Kasturba Road, Sampangi Rama Nagar, Bangalore, Karnataka 560001",
    casHours: 4,
    maxParticipants: 25,
    currentSignups: 12,
    status: "Active",
    tags: ["Environment", "Community Service"],
    requirements: ["Comfortable clothing", "Water bottle", "Sun protection"],
    createdDate: "2025-01-10",
  },
  2: {
    id: 2,
    title: "Community Garden Project",
    description:
      "Help maintain and develop our community garden space. Activities include weeding, planting seasonal vegetables, and maintaining garden beds. Great opportunity to learn about sustainable gardening practices.",
    date: "2025-02-20",
    time: "02:00 PM",
    location: "Indiranagar Community Center",
    address: "100 Feet Road, Indiranagar, Bangalore, Karnataka 560038",
    casHours: 3,
    maxParticipants: 15,
    currentSignups: 8,
    status: "Active",
    tags: ["Environment", "Education"],
    requirements: ["Garden gloves", "Water bottle", "Comfortable shoes"],
    createdDate: "2025-01-12",
  },
}

export function NGOViewEventPage({ eventId, onBack, onEdit }: NGOViewEventPageProps) {
  const event = eventId && mockEventData[eventId as keyof typeof mockEventData]

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <p className="text-gray-600">Event not found</p>
            <Button onClick={onBack} className="mt-4">
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="flex">
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Volinity
            </h1>
            <p className="text-sm text-gray-600 mt-1">NGO Dashboard</p>
          </div>
        </div>

        <div className="flex-1 p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Button variant="ghost" onClick={onBack} className="p-2">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Event Details</h1>
                  <p className="text-gray-600">View complete event information</p>
                </div>
              </div>
              <Button
                onClick={() => onEdit(event.id)}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Event
              </Button>
            </div>
          </div>

          <div className="max-w-4xl space-y-6">
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{event.title}</h2>
                    <p className="text-gray-600 leading-relaxed">{event.description}</p>
                  </div>
                  <Badge variant="secondary" className={`ml-4 ${getStatusColor(event.status)}`}>
                    {event.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="font-medium text-gray-900">{event.date}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Time</p>
                      <p className="font-medium text-gray-900">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Location</p>
                      <p className="font-medium text-gray-900">{event.location}</p>
                      <p className="text-sm text-gray-600">{event.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <UserCheck className="h-5 w-5 text-blue-600 mt-1" />
                    <div>
                      <p className="text-sm text-gray-500">Service Hours</p>
                      <p className="font-medium text-gray-900">{event.casHours} hours</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-500">Participants</p>
                      <p className="font-medium text-gray-900">
                        {event.currentSignups} / {event.maxParticipants} signed up
                      </p>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${(event.currentSignups / event.maxParticipants) * 100}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Tag className="h-5 w-5 text-blue-600" />
                  Tags & Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="font-semibold text-gray-900 mb-4">Requirements</h3>
                <ul className="space-y-2">
                  {event.requirements.map((req, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      {req}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="font-semibold text-gray-900 mb-4">Event Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Created Date</p>
                    <p className="font-medium text-gray-900">{event.createdDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Event ID</p>
                    <p className="font-medium text-gray-900">#{event.id}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
