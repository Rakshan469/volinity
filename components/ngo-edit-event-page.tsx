"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Calendar, MapPin, Users, Clock, Tag } from "lucide-react"

interface NGOEditEventPageProps {
  eventId: number | null
  onBack: () => void
  onSave: () => void
}

const mockEventData = {
  1: {
    title: "Tree Planting Drive",
    description: "Join us for a community tree planting initiative at Cubbon Park",
    date: "2025-02-15",
    time: "09:00",
    location: "Cubbon Park, Bangalore",
    address: "Kasturba Road, Sampangi Rama Nagar, Bangalore, Karnataka 560001",
    casHours: "4",
    maxParticipants: "25",
    category: "Environment",
    tags: "Environment, Community Service",
  },
  2: {
    title: "Community Garden Project",
    description: "Help maintain and develop our community garden space",
    date: "2025-02-20",
    time: "14:00",
    location: "Indiranagar Community Center",
    address: "100 Feet Road, Indiranagar, Bangalore, Karnataka 560038",
    casHours: "3",
    maxParticipants: "15",
    category: "Environment",
    tags: "Environment, Education",
  },
}

export function NGOEditEventPage({ eventId, onBack, onSave }: NGOEditEventPageProps) {
  const eventData = eventId && mockEventData[eventId as keyof typeof mockEventData]

  const [formData, setFormData] = useState({
    title: eventData?.title || "",
    description: eventData?.description || "",
    date: eventData?.date || "",
    time: eventData?.time || "",
    location: eventData?.location || "",
    address: eventData?.address || "",
    casHours: eventData?.casHours || "",
    maxParticipants: eventData?.maxParticipants || "",
    category: eventData?.category || "Environment",
    tags: eventData?.tags || "",
  })

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSave = () => {
    onSave()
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
            <div className="flex items-center gap-4 mb-6">
              <Button variant="ghost" onClick={onBack} className="p-2">
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Edit Event</h1>
                <p className="text-gray-600">Update your event details</p>
              </div>
            </div>
          </div>

          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm max-w-3xl">
            <CardContent className="p-8">
              <form className="space-y-6">
                <div>
                  <Label htmlFor="title">Event Title *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className="mt-2"
                    placeholder="e.g., Tree Planting Drive"
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    className="mt-2 min-h-[100px]"
                    placeholder="Describe your volunteering opportunity..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="date" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Event Date *
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="time" className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Start Time *
                    </Label>
                    <Input
                      id="time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleChange("time", e.target.value)}
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="location" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Location Name *
                  </Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                    className="mt-2"
                    placeholder="e.g., Cubbon Park"
                  />
                </div>

                <div>
                  <Label htmlFor="address">Full Address *</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    className="mt-2"
                    placeholder="Complete address with pincode"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="casHours">Service Hours *</Label>
                    <Input
                      id="casHours"
                      type="number"
                      value={formData.casHours}
                      onChange={(e) => handleChange("casHours", e.target.value)}
                      className="mt-2"
                      placeholder="e.g., 4"
                    />
                  </div>

                  <div>
                    <Label htmlFor="maxParticipants" className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Max Participants *
                    </Label>
                    <Input
                      id="maxParticipants"
                      type="number"
                      value={formData.maxParticipants}
                      onChange={(e) => handleChange("maxParticipants", e.target.value)}
                      className="mt-2"
                      placeholder="e.g., 25"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => handleChange("category", value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Environment">Environment</SelectItem>
                      <SelectItem value="Education">Education</SelectItem>
                      <SelectItem value="Community Service">Community Service</SelectItem>
                      <SelectItem value="Elderly Care">Elderly Care</SelectItem>
                      <SelectItem value="Animal Welfare">Animal Welfare</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="tags" className="flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    Tags
                  </Label>
                  <Input
                    id="tags"
                    value={formData.tags}
                    onChange={(e) => handleChange("tags", e.target.value)}
                    className="mt-2"
                    placeholder="Separate with commas (e.g., Environment, Community Service)"
                  />
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    type="button"
                    onClick={handleSave}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                  <Button type="button" variant="outline" onClick={onBack} className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
