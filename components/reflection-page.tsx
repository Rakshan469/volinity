"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  Calendar,
  Clock,
  FileText,
  Upload,
  Save,
  Send,
  Heart,
  Users,
  Leaf,
  BookOpen,
  CheckCircle,
  PenTool,
} from "lucide-react"

// Only show activities that are both applied to AND completed
const completedActivities = [
  {
    id: 1,
    title: "Tree Planting Drive",
    date: "2025-01-15",
    strand: "Service",
    casHours: 5,
    organization: "Green Earth Initiative",
    applied: true,
    completed: true,
    hasReflection: false,
    reflectionData: null,
    color: "from-green-400 to-green-600",
    icon: Leaf,
  },
  {
    id: 2,
    title: "Art Workshop for Kids",
    date: "2025-01-10",
    strand: "Creativity",
    casHours: 6,
    organization: "Creative Arts Center",
    applied: true,
    completed: true,
    hasReflection: true,
    reflectionData: {
      "what-did-you-do":
        "I helped organize and facilitate art workshops for children aged 6-12. I chose this activity because I'm passionate about creativity and wanted to inspire young minds to express themselves through art.",
      "challenges-faced":
        "Initially, it was challenging to manage a group of energetic children and keep them focused on their projects. Some children were shy and hesitant to participate.",
      "skills-developed":
        "I developed patience, communication skills, and learned how to adapt my teaching style to different learning preferences. I also improved my organizational and leadership abilities.",
      "community-impact":
        "The workshops provided children with a creative outlet and helped build their confidence. Parents mentioned that their children were more excited about art and continued creating at home.",
      "future-improvements":
        "Next time, I would prepare more structured activities for different skill levels and bring additional materials to accommodate various interests.",
    },
    color: "from-purple-400 to-purple-600",
    icon: BookOpen,
  },
  {
    id: 3,
    title: "Food Bank Volunteer",
    date: "2025-01-08",
    strand: "Service",
    casHours: 4,
    organization: "City Food Bank",
    applied: true,
    completed: true,
    hasReflection: false,
    reflectionData: null,
    color: "from-blue-400 to-blue-600",
    icon: Heart,
  },
  {
    id: 4,
    title: "Community Sports Day",
    date: "2025-01-05",
    strand: "Activity",
    casHours: 3,
    organization: "Local Sports Club",
    applied: true,
    completed: true,
    hasReflection: true,
    reflectionData: {
      "what-did-you-do":
        "I helped coordinate and run various sports activities for community members of all ages. I was motivated to promote physical activity and bring people together through sports.",
      "challenges-faced":
        "Weather conditions were challenging, and we had to quickly adapt some outdoor activities to indoor alternatives. Managing different age groups required careful planning.",
      "skills-developed":
        "I improved my event management skills, learned to think quickly under pressure, and developed better communication skills when working with diverse groups.",
      "community-impact":
        "The event brought together families and neighbors who might not otherwise interact, promoting community cohesion and encouraging healthy lifestyle choices.",
      "future-improvements":
        "I would create more detailed backup plans for weather contingencies and prepare more age-appropriate activities for younger children.",
    },
    color: "from-orange-400 to-orange-600",
    icon: Users,
  },
  {
    id: 5,
    title: "Senior Center Reading",
    date: "2025-01-03",
    strand: "Service",
    casHours: 4,
    organization: "Golden Years Foundation",
    applied: true,
    completed: true,
    hasReflection: false,
    reflectionData: null,
    color: "from-teal-400 to-teal-600",
    icon: BookOpen,
  },
  {
    id: 6,
    title: "Beach Cleanup Drive",
    date: "2024-12-28",
    strand: "Service",
    casHours: 4,
    organization: "Ocean Conservation Society",
    applied: true,
    completed: true,
    hasReflection: true,
    reflectionData: null,
    color: "from-cyan-400 to-cyan-600",
    icon: Leaf,
  },
]

const reflectionQuestions = [
  {
    id: "what-did-you-do",
    label: "What did you do and why?",
    placeholder: "Describe the activities you participated in and your motivation for choosing this opportunity...",
  },
  {
    id: "challenges-faced",
    label: "What challenges did you face?",
    placeholder: "Reflect on any difficulties or obstacles you encountered during the activity...",
  },
  {
    id: "skills-developed",
    label: "What skills did you develop?",
    placeholder: "Think about the new skills you learned or existing skills you improved...",
  },
  {
    id: "community-impact",
    label: "How did this impact others or the community?",
    placeholder: "Consider the positive effects your contribution had on others or the wider community...",
  },
  {
    id: "future-improvements",
    label: "What would you do differently next time?",
    placeholder: "Reflect on what you learned and how you might approach similar activities in the future...",
  },
]

interface ReflectionPageProps {
  onBack: () => void
}

export function ReflectionPage({ onBack }: ReflectionPageProps) {
  const [filterMode, setFilterMode] = useState<"pending" | "past">("pending")
  const [selectedActivity, setSelectedActivity] = useState<(typeof completedActivities)[0] | null>(null)
  const [reflectionData, setReflectionData] = useState<Record<string, string>>({})
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedReflections, setSubmittedReflections] = useState<Record<number, any>>({
    2: {
      "what-did-you-do":
        "I helped organize and facilitate art workshops for children aged 6-12. I chose this activity because I'm passionate about creativity and wanted to inspire young minds to express themselves through art.",
      "challenges-faced":
        "Initially, it was challenging to manage a group of energetic children and keep them focused on their projects. Some children were shy and hesitant to participate.",
      "skills-developed":
        "I developed patience, communication skills, and learned how to adapt my teaching style to different learning preferences. I also improved my organizational and leadership abilities.",
      "community-impact":
        "The workshops provided children with a creative outlet and helped build their confidence. Parents mentioned that their children were more excited about art and continued creating at home.",
      "future-improvements":
        "Next time, I would prepare more structured activities for different skill levels and bring additional materials to accommodate various interests.",
    },
    4: {
      "what-did-you-do":
        "I helped coordinate and run various sports activities for community members of all ages. I was motivated to promote physical activity and bring people together through sports.",
      "challenges-faced":
        "Weather conditions were challenging, and we had to quickly adapt some outdoor activities to indoor alternatives. Managing different age groups required careful planning.",
      "skills-developed":
        "I improved my event management skills, learned to think quickly under pressure, and developed better communication skills when working with diverse groups.",
      "community-impact":
        "The event brought together families and neighbors who might not otherwise interact, promoting community cohesion and encouraging healthy lifestyle choices.",
      "future-improvements":
        "I would create more detailed backup plans for weather contingencies and prepare more age-appropriate activities for younger children.",
    },
    6: {},
  })
  const [viewingReflection, setViewingReflection] = useState<number | null>(null)

  // Filter activities based on current mode and reflection status
  const filteredActivities = completedActivities.filter((activity) => {
    const hasSubmittedReflection = submittedReflections[activity.id] || activity.hasReflection

    if (filterMode === "pending") {
      return !hasSubmittedReflection
    } else {
      return hasSubmittedReflection
    }
  })

  const handleReflectionChange = (questionId: string, value: string) => {
    setReflectionData((prev) => ({
      ...prev,
      [questionId]: value,
    }))
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setUploadedFiles((prev) => [...prev, ...files])
  }

  const handleSaveDraft = async () => {
    setIsSaving(true)
    setTimeout(() => {
      setIsSaving(false)
    }, 1000)
  }

  const handleSubmitReflection = async () => {
    if (!selectedActivity) return

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)

      // Save the reflection data
      setSubmittedReflections((prev) => ({
        ...prev,
        [selectedActivity.id]: { ...reflectionData },
      }))

      // Clear form and close
      setSelectedActivity(null)
      setReflectionData({})
      setUploadedFiles([])
    }, 1500)
  }

  const handleViewReflection = (activityId: number) => {
    setViewingReflection(activityId)
  }

  const handleCloseReflectionView = () => {
    setViewingReflection(null)
  }

  const pendingCount = completedActivities.filter(
    (activity) => !(submittedReflections[activity.id] || activity.hasReflection),
  ).length

  const pastCount = completedActivities.filter(
    (activity) => submittedReflections[activity.id] || activity.hasReflection,
  ).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="default"
            onClick={onBack}
            className="mb-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Your Reflections</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Reflect on your completed volunteering experiences and document your CAS journey
            </p>
          </div>
        </div>

        {/* Filter Toggle Buttons */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200">
            <div className="flex gap-1">
              <Button
                variant={filterMode === "pending" ? "default" : "ghost"}
                onClick={() => setFilterMode("pending")}
                className={`rounded-full px-6 py-2 transition-all duration-300 ${
                  filterMode === "pending"
                    ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <PenTool className="h-4 w-4 mr-2" />
                Pending Reflections ({pendingCount})
              </Button>
              <Button
                variant={filterMode === "past" ? "default" : "ghost"}
                onClick={() => setFilterMode("past")}
                className={`rounded-full px-6 py-2 transition-all duration-300 ${
                  filterMode === "past"
                    ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Past Reflections ({pastCount})
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Activities Grid */}
          <div className={`${selectedActivity ? "lg:col-span-1" : "lg:col-span-3"} transition-all duration-500`}>
            <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                  {filterMode === "pending" ? (
                    <>
                      <PenTool className="h-6 w-6 text-blue-600" />
                      Activities Awaiting Reflection
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-6 w-6 text-purple-600" />
                      Completed Reflections
                    </>
                  )}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {filterMode === "pending"
                    ? "Complete your reflections for these finished activities"
                    : "Review your submitted reflections"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {filteredActivities.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                      {filterMode === "pending" ? (
                        <PenTool className="h-8 w-8 text-gray-400" />
                      ) : (
                        <CheckCircle className="h-8 w-8 text-gray-400" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                      {filterMode === "pending" ? "All caught up!" : "No reflections yet"}
                    </h3>
                    <p className="text-gray-500">
                      {filterMode === "pending"
                        ? "You've completed reflections for all your finished activities."
                        : "Complete some activities and write reflections to see them here."}
                    </p>
                  </div>
                ) : (
                  <div
                    className={`grid gap-4 ${
                      selectedActivity ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                    }`}
                  >
                    {filteredActivities.map((activity) => {
                      const IconComponent = activity.icon
                      const hasSubmittedReflection = submittedReflections[activity.id] || activity.hasReflection

                      return (
                        <Card
                          key={activity.id}
                          className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 border-0 overflow-hidden ${
                            selectedActivity?.id === activity.id
                              ? "ring-2 ring-blue-500 shadow-xl scale-105"
                              : "shadow-md hover:shadow-lg"
                          }`}
                          onClick={() => {
                            if (hasSubmittedReflection) {
                              handleViewReflection(activity.id)
                            } else {
                              setSelectedActivity(activity)
                            }
                          }}
                        >
                          <div className={`h-2 bg-gradient-to-r ${activity.color}`}></div>
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between">
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg bg-gradient-to-r ${activity.color}`}>
                                  <IconComponent className="h-4 w-4 text-white" />
                                </div>
                                <div className="flex-1">
                                  <CardTitle className="text-sm font-semibold text-gray-900 leading-tight">
                                    {activity.title}
                                  </CardTitle>
                                  <CardDescription className="text-xs text-gray-600 mt-1">
                                    {activity.organization}
                                  </CardDescription>
                                </div>
                              </div>
                              <Badge
                                className={`text-xs animate-in fade-in duration-500 ${
                                  hasSubmittedReflection
                                    ? "bg-green-100 text-green-800"
                                    : "bg-orange-100 text-orange-800"
                                }`}
                              >
                                {hasSubmittedReflection ? (
                                  <>
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Reflected
                                  </>
                                ) : (
                                  <>
                                    <PenTool className="h-3 w-3 mr-1" />
                                    Pending
                                  </>
                                )}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <div className="space-y-2 mb-3">
                              <div className="flex items-center gap-2 text-xs text-gray-600">
                                <Calendar className="h-3 w-3" />
                                {activity.date}
                              </div>
                              <div className="flex items-center gap-2 text-xs text-gray-600">
                                <Clock className="h-3 w-3" />
                                {activity.casHours}h
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-xs">
                                {activity.strand}
                              </Badge>
                              <Button
                                size="sm"
                                className={`text-xs transition-all duration-300 ${
                                  hasSubmittedReflection
                                    ? "bg-green-500 hover:bg-green-600 text-white"
                                    : `bg-gradient-to-r ${activity.color} hover:opacity-90 text-white`
                                }`}
                              >
                                {hasSubmittedReflection ? "View Reflection" : "Write Reflection"}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Reflection Form */}
          {selectedActivity && (
            <div className="lg:col-span-2">
              <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl text-gray-900">Reflection: {selectedActivity.title}</CardTitle>
                      <CardDescription className="text-gray-600 mt-1">
                        {selectedActivity.organization} • {selectedActivity.date} • {selectedActivity.casHours}h CAS
                      </CardDescription>
                    </div>
                    <Badge className={`bg-gradient-to-r ${selectedActivity.color} text-white`}>
                      {selectedActivity.strand}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Reflection Questions */}
                  {reflectionQuestions.map((question) => (
                    <div key={question.id} className="space-y-2">
                      <Label htmlFor={question.id} className="text-sm font-medium text-gray-700">
                        {question.label}
                      </Label>
                      <Textarea
                        id={question.id}
                        placeholder={question.placeholder}
                        value={reflectionData[question.id] || ""}
                        onChange={(e) => handleReflectionChange(question.id, e.target.value)}
                        className="min-h-[100px] resize-none border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  ))}

                  {/* File Upload Section */}
                  <div className="space-y-3">
                    <Label className="text-sm font-medium text-gray-700">
                      Upload Supporting Documents or Images (Optional)
                    </Label>
                    <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center hover:border-blue-300 transition-colors">
                      <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-2">Drag and drop files here, or click to browse</p>
                      <Input
                        type="file"
                        multiple
                        accept="image/*,.pdf,.doc,.docx"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                      />
                      <Label
                        htmlFor="file-upload"
                        className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                      >
                        Choose Files
                      </Label>
                    </div>

                    {/* Uploaded Files */}
                    {uploadedFiles.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-700">Uploaded Files:</p>
                        {uploadedFiles.map((file, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                            <FileText className="h-4 w-4 text-gray-500" />
                            <span className="text-sm text-gray-700">{file.name}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setUploadedFiles((prev) => prev.filter((_, i) => i !== index))}
                              className="ml-auto h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                            >
                              ×
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <Button
                      variant="outline"
                      onClick={handleSaveDraft}
                      disabled={isSaving}
                      className="flex-1 bg-transparent border-blue-200 text-blue-700 hover:bg-blue-50"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {isSaving ? "Saving..." : "Save Draft"}
                    </Button>
                    <Button
                      onClick={handleSubmitReflection}
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      {isSubmitting ? "Submitting..." : "Submit Reflection"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Reflection Viewing Modal */}
        {viewingReflection && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
              <CardHeader className="pb-4 border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl text-gray-900">
                      Reflection: {completedActivities.find((a) => a.id === viewingReflection)?.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 mt-1">
                      {completedActivities.find((a) => a.id === viewingReflection)?.organization} •{" "}
                      {completedActivities.find((a) => a.id === viewingReflection)?.date} •{" "}
                      {completedActivities.find((a) => a.id === viewingReflection)?.casHours}h CAS
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Completed
                    </Badge>
                    <Button variant="ghost" onClick={handleCloseReflectionView} className="h-8 w-8 p-0">
                      ×
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="overflow-y-auto max-h-[calc(90vh-120px)] p-6">
                <div className="space-y-6">
                  {reflectionQuestions.map((question) => {
                    const answer =
                      submittedReflections[viewingReflection]?.[question.id] ||
                      completedActivities.find((a) => a.id === viewingReflection)?.reflectionData?.[question.id] ||
                      "No response provided."

                    return (
                      <div key={question.id} className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">{question.label}</Label>
                        <div className="p-4 bg-gray-50 rounded-lg border">
                          <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{answer}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
