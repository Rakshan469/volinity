"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Mail, Lock, Heart, Users, Sprout, Shield } from "lucide-react"

interface SignInPageProps {
  onNavigate: (tab: string) => void
}

export function SignInPage({ onNavigate }: SignInPageProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      onNavigate("dashboard")
    }, 1500)
  }

  const handleGoogleSignIn = () => {
    setIsLoading(true)
    // Simulate Google OAuth
    setTimeout(() => {
      setIsLoading(false)
      onNavigate("dashboard")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button
                onClick={() => onNavigate("homepage")}
                className="mr-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Volinity
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => onNavigate("login")} className="text-gray-600 hover:text-gray-900">
                Sign In
              </Button>
              <Button
                variant="ghost"
                onClick={() => onNavigate("homepage")}
                className="text-gray-600 hover:text-gray-900"
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Landing Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Lock Icon and Message */}
          <div className="mb-12">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full mb-6 shadow-lg">
                  <Shield className="h-12 w-12 text-blue-600" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                  <Lock className="h-4 w-4 text-white" />
                </div>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Create your volunteer profile and{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                start making
              </span>{" "}
              a difference today
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              To apply for events, track your Service hours, and earn certificates.
            </p>

            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-12 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 mb-16"
              onClick={() => document.getElementById("signin-form")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get Started
            </Button>
          </div>

          {/* Background Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-indigo-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
            <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-purple-200 rounded-full opacity-20 animate-pulse delay-2000"></div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12" id="signin-form">
        <div className="w-full max-w-4xl">
          {/* Welcome Section */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full mb-4">
                  <div className="flex items-center gap-1">
                    <Heart className="h-6 w-6 text-blue-600" />
                    <Users className="h-6 w-6 text-indigo-600" />
                    <Sprout className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Volunteer Profile</h1>
            <p className="text-gray-600 text-lg">
              Tell us about yourself to get personalized volunteering opportunities
            </p>
          </div>

          {/* Profile Form Card */}
          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="space-y-1 pb-6">
              <CardTitle className="text-2xl font-semibold text-center text-gray-900">Join Volinity</CardTitle>
              <CardDescription className="text-center text-gray-600">
                Complete your profile to start making a difference
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              <form
                className="space-y-8"
                onSubmit={(e) => {
                  e.preventDefault()
                  setIsLoading(true)
                  setTimeout(() => {
                    setIsLoading(false)
                    onNavigate("dashboard")
                  }, 2000)
                }}
              >
                {/* Section 1: Personal Details */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">1</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Personal Details</h3>
                      <p className="text-sm text-gray-600">Basic information about you</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                        Full Name *
                      </Label>
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Email *
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="age" className="text-sm font-medium text-gray-700">
                        Age *
                      </Label>
                      <Input
                        id="age"
                        type="number"
                        placeholder="Your age"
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
                        type="text"
                        placeholder="Your school name"
                        className="h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="grade" className="text-sm font-medium text-gray-700">
                        Grade/IB Year *
                      </Label>
                      <select
                        id="grade"
                        className="w-full h-12 px-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 bg-white"
                        required
                      >
                        <option value="">Select your grade</option>
                        <option value="IB1">IB1</option>
                        <option value="IB2">IB2</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Section 2: Volunteering Interests & Motivation */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-semibold">2</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Volunteering Interests & Motivation</h3>
                      <p className="text-sm text-gray-600">What causes inspire you?</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-gray-700">Select your volunteering interests:</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { name: "Education", icon: "📚" },
                        { name: "Environment", icon: "🌱" },
                        { name: "Animal Welfare", icon: "🐾" },
                        { name: "Arts & Culture", icon: "🎨" },
                        { name: "Healthcare", icon: "🏥" },
                        { name: "Elderly Care", icon: "👴" },
                        { name: "Hunger Relief", icon: "🍽️" },
                        { name: "Mental Health", icon: "🧠" },
                      ].map((interest) => (
                        <label
                          key={interest.name}
                          className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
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
                      rows={4}
                      placeholder="Tell us about the causes that inspire you and why you want to make a difference..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 resize-none"
                    />
                  </div>
                </div>

                <Separator />

                {/* Section 3: Previous Volunteering Experience */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 font-semibold">3</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Previous Volunteering Experience</h3>
                      <p className="text-sm text-gray-600">Share your volunteering background</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-gray-700">Have you volunteered before?</Label>
                    <div className="flex gap-6">
                      <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="radio"
                          name="hasExperience"
                          value="yes"
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm font-medium text-gray-700">Yes, I have experience</span>
                      </label>
                      <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="radio"
                          name="hasExperience"
                          value="no"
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
                        rows={4}
                        placeholder="Share your volunteering journey, what you learned, and what motivated you..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Section 4: Service Goal */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-orange-600 font-semibold">4</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Service Goal</h3>
                      <p className="text-sm text-gray-600">Set your volunteering target</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="serviceGoal" className="text-sm font-medium text-gray-700">
                        My Service Hours Goal
                      </Label>
                      <div className="flex items-center gap-4">
                        <Input
                          id="serviceGoal"
                          type="number"
                          placeholder="50"
                          min="1"
                          max="500"
                          className="w-32 h-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                        <span className="text-gray-600 font-medium">hours</span>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-sm text-blue-800">
                          <strong>💡 Recommendation:</strong> Most IB students aim for 50-100 hours for CAS
                          requirements. Start with a goal that feels achievable and you can always adjust it later!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Section 5: Optional Upload */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <span className="text-indigo-600 font-semibold">5</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Optional Documents</h3>
                      <p className="text-sm text-gray-600">Upload supporting documents (optional)</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="resume" className="text-sm font-medium text-gray-700">
                      Upload Resume or CAS Log (Optional)
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                      <input type="file" id="resume" accept=".pdf,.jpg,.jpeg,.png" className="hidden" />
                      <label htmlFor="resume" className="cursor-pointer">
                        <div className="text-gray-500">
                          <svg
                            className="mx-auto h-16 w-16 text-gray-400 mb-4"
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
                          <p className="text-lg font-medium mb-2">Click to upload or drag and drop</p>
                          <p className="text-sm text-gray-400">PDF, JPG, PNG up to 10MB</p>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Creating Your Profile...
                      </div>
                    ) : (
                      "Create My Volunteer Profile"
                    )}
                  </Button>
                </div>

                {/* Success Message */}
                {isLoading && (
                  <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-green-800 font-medium">
                      🎉 Welcome to Volinity! Your profile is being created...
                    </p>
                  </div>
                )}
              </form>

              {/* Sign In Link */}
              <div className="text-center pt-6 border-t border-gray-200">
                <p className="text-gray-600">
                  Already have an account?{" "}
                  <button
                    onClick={() => onNavigate("login")}
                    className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                  >
                    Sign In
                  </button>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Bottom Illustration */}
          <div className="mt-8 text-center">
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

      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-100 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-indigo-100 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-purple-100 rounded-full opacity-20 animate-pulse delay-2000"></div>
      </div>
    </div>
  )
}
