"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Check, Heart, Users, Sprout, Save } from 'lucide-react'

interface MyProfilePageProps {
  onBack: () => void
}

export function MyProfilePage({ onBack }: MyProfilePageProps) {
  // Mock data that would normally come from a database
  const [formData, setFormData] = useState({
    fullName: "Rohan Tengli",
    age: 16,
    school: "The International School Bangalore",
    grade: "11",
    interests: {
      education: true,
      environment: true,
      animalWelfare: false,
      artsCulture: true,
      healthcare: false,
      elderlyCare: false,
      hungerRelief: true,
      mentalHealth: false,
    },
    passions:
      "I'm passionate about environmental conservation and education. I believe that teaching others about sustainability is key to creating lasting change.",
    hasVolunteeredBefore: "yes",
    experience:
      "I've volunteered at local beach cleanups and helped organize a tree-planting event at my previous school.",
    serviceGoalHours: 50,
    currentHours: 17,
  })

  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCheckboxChange = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: {
        ...prev.interests,
        [interest]: !prev.interests[interest as keyof typeof prev.interests],
      },
    }))
  }

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call to update profile
    setTimeout(() => {
      setIsLoading(false)
      setShowSuccess(true)

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false)
      }, 3000)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack} className="p-2 rounded-full hover:bg-white/50 transition-colors">
              <ArrowLeft className="h-5 w-5 text-gray-600" />
              <span className="sr-only">Back</span>
            </Button>
            <div>
              <h1 className="font-bold text-gray-900 text-2xl md:text-3xl">My Profile</h1>
              <p className="text-gray-600 text-sm md:text-base">View and edit your volunteer profile information</p>
            </div>
          </div>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3 text-green-800 animate-fade-in">
            <div className="bg-green-100 rounded-full p-1">
              <Check className="h-5 w-5 text-green-600" />
            </div>
            <p className="font-medium">Profile updated successfully!</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Personal Info */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold">1</span>
                </div>
                <div>
                  <CardTitle className="text-xl">Personal Information</CardTitle>
                  <CardDescription>Your basic details</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age" className="text-sm font-medium text-gray-700">
                    Age *
                  </Label>
                  <Input
                    id="age"
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleInputChange}
                    min="13"
                    max="25"
                    className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="school" className="text-sm font-medium text-gray-700">
                    School Name *
                  </Label>
                  <Input
                    id="school"
                    name="school"
                    type="text"
                    value={formData.school}
                    onChange={handleInputChange}
                    className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="grade" className="text-sm font-medium text-gray-700">
                    Grade *
                  </Label>
                  <select
                    id="grade"
                    name="grade"
                    value={formData.grade}
                    onChange={handleInputChange}
                    className="w-full h-12 px-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 bg-white"
                    required
                  >
                    <option value="8">Grade 8</option>
                    <option value="9">Grade 9</option>
                    <option value="10">Grade 10</option>
                    <option value="11">Grade 11</option>
                    <option value="12">Grade 12</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Volunteering Interests & Motivation */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-semibold">2</span>
                </div>
                <div>
                  <CardTitle className="text-xl">Volunteering Interests & Motivation</CardTitle>
                  <CardDescription>What causes inspire you?</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label className="text-sm font-medium text-gray-700">Select your volunteering interests:</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { key: "education", name: "Education", icon: "📚" },
                    { key: "environment", name: "Environment", icon: "🌱" },
                    { key: "animalWelfare", name: "Animal Welfare", icon: "🐾" },
                    { key: "artsCulture", name: "Arts & Culture", icon: "🎨" },
                    { key: "healthcare", name: "Healthcare", icon: "🏥" },
                    { key: "elderlyCare", name: "Elderly Care", icon: "👴" },
                    { key: "hungerRelief", name: "Hunger Relief", icon: "🍽️" },
                    { key: "mentalHealth", name: "Mental Health", icon: "🧠" },
                  ].map((interest) => (
                    <label
                      key={interest.key}
                      className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                        formData.interests[interest.key as keyof typeof formData.interests]
                          ? "bg-blue-50 border-blue-200"
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.interests[interest.key as keyof typeof formData.interests]}
                        onChange={() => handleCheckboxChange(interest.key)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-lg">{interest.icon}</span>
                      <span className="text-sm text-gray-700 font-medium">{interest.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="passions" className="text-sm font-medium text-gray-700">
                  What causes are you most passionate about?
                </Label>
                <textarea
                  id="passions"
                  name="passions"
                  rows={4}
                  value={formData.passions}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Volunteering Experience */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-semibold">3</span>
                </div>
                <div>
                  <CardTitle className="text-xl">Volunteering Experience</CardTitle>
                  <CardDescription>Share your volunteering background</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label className="text-sm font-medium text-gray-700">Have you volunteered before?</Label>
                <div className="flex gap-6">
                  <label
                    className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.hasVolunteeredBefore === "yes"
                        ? "bg-blue-50 border-blue-200"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="hasVolunteeredBefore"
                      value="yes"
                      checked={formData.hasVolunteeredBefore === "yes"}
                      onChange={handleRadioChange}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Yes, I have experience</span>
                  </label>
                  <label
                    className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                      formData.hasVolunteeredBefore === "no"
                        ? "bg-blue-50 border-blue-200"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="hasVolunteeredBefore"
                      value="no"
                      checked={formData.hasVolunteeredBefore === "no"}
                      onChange={handleRadioChange}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">No, I'm new to volunteering</span>
                  </label>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-sm font-medium text-gray-700">
                    Briefly describe your previous experience (if any)
                  </Label>
                  <textarea
                    id="experience"
                    name="experience"
                    rows={4}
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 resize-none"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 4: Service Goal */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 font-semibold">4</span>
                </div>
                <div>
                  <CardTitle className="text-xl">Service Goal</CardTitle>
                  <CardDescription>Track your progress</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="serviceGoalHours" className="text-sm font-medium text-gray-700">
                    My Service Hours Goal
                  </Label>
                  <div className="flex items-center gap-4">
                    <Input
                      id="serviceGoalHours"
                      name="serviceGoalHours"
                      type="number"
                      value={formData.serviceGoalHours}
                      onChange={handleInputChange}
                      min="1"
                      max="500"
                      className="w-32 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-gray-600 font-medium">hours</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Current Progress</span>
                    <span className="text-sm text-gray-500">
                      {formData.currentHours}/{formData.serviceGoalHours} hours
                    </span>
                  </div>
                  <Progress value={(formData.currentHours / formData.serviceGoalHours) * 100} className="h-2 md:h-3" />
                  <p className="text-sm text-gray-500">
                    {formData.serviceGoalHours - formData.currentHours} more hours to reach your goal
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 5: Optional Upload */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-indigo-600 font-semibold">5</span>
                </div>
                <div>
                  <CardTitle className="text-xl">Documents</CardTitle>
                  <CardDescription>Your uploaded files</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">CAS_Log_2023.pdf</p>
                      <p className="text-xs text-gray-500">Uploaded on Jan 15, 2023</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                      Remove
                    </Button>
                  </div>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <input type="file" id="newDocument" accept=".pdf,.jpg,.jpeg,.png" className="hidden" />
                  <label htmlFor="newDocument" className="cursor-pointer">
                    <div className="text-gray-500">
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <p className="mt-2 text-sm font-medium">Upload a new document</p>
                      <p className="text-xs text-gray-400">PDF, JPG, PNG up to 10MB</p>
                    </div>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button
              type="submit"
              disabled={isLoading}
              className="px-8 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Save className="h-5 w-5" />
                  <span>Save Changes</span>
                </div>
              )}
            </Button>
          </div>
        </form>

        {/* Bottom Illustration */}
        <div className="mt-12 text-center">
          <div className="flex justify-center items-center gap-6 text-gray-400">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5" />
              <span className="text-sm font-medium">Service</span>
            </div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">Community</span>
            </div>
            <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
            <div className="flex items-center gap-2">
              <Sprout className="h-5 w-5" />
              <span className="text-sm font-medium">Growth</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
