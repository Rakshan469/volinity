"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Clock,
  MapPin,
  Heart,
  Users,
  Leaf,
  BookOpen,
  ArrowRight,
  Star,
  Award,
  Target,
  CalendarDays,
} from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import { ScrollRevealCard } from "@/components/scroll-reveal-card"

const featuredEvents = [
  {
    id: 1,
    title: "Tree Planting Drive",
    organization: "Green Bangalore Foundation",
    location: "Cubbon Park, Bangalore",
    time: "9:00 AM - 12:00 PM",
    casHours: 4,
    color: "from-purple-400 to-purple-600",
    icon: Heart,
  },
  {
    id: 2,
    title: "Tutoring Underprivileged Children",
    organization: "Teach Forward",
    location: "Indiranagar Learning Centre",
    time: "3:00 PM - 6:00 PM",
    casHours: 3,
    color: "from-teal-400 to-teal-600",
    icon: Leaf,
  },
  {
    id: 3,
    title: "Animal Shelter Volunteering",
    organization: "CARE (Compassionate Animal Rescue Enterprise)",
    location: "Koramangala Shelter",
    time: "2:00 PM - 6:00 PM",
    casHours: 4,
    color: "from-orange-400 to-orange-600",
    icon: BookOpen,
  },
  {
    id: 4,
    title: "Senior Citizen Game Day",
    organization: "AgeWell Foundation",
    location: "Jayanagar Elderly Centre",
    time: "11:00 AM - 3:00 PM",
    casHours: 4,
    color: "from-blue-400 to-blue-600",
    icon: Users,
  },
]

const features = [
  {
    icon: Target,
    title: "Track Service Hours",
    description: "Easily log and monitor service hours for school, graduation, or program requirements.",
    color: "text-purple-600",
  },
  {
    icon: Star,
    title: "Discover Opportunities",
    description: "Find verified volunteering events that match your interests and schedule.",
    color: "text-teal-600",
  },
  {
    icon: Award,
    title: "Earn Certificates",
    description: "Get official recognition for your volunteer work with digital certificates.",
    color: "text-orange-600",
  },
]

interface HomepageProps {
  onNavigate: (tab: string) => void
}

export function Homepage({ onNavigate }: HomepageProps) {
  const [selectedCity, setSelectedCity] = useState<string>("all")
  const [selectedCause, setSelectedCause] = useState<string>("all")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)

  // Placeholder for user sign-up status. Replace with actual authentication logic.
  const [isUserSignedUp, setIsUserSignedUp] = useState(false) // Set to true to test direct navigation

  const handleStudentSignIn = () => {
    onNavigate("login") // Navigate to dedicated student login page
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="font-bold bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent text-3xl sm:text-4xl lg:text-5xl">
                  Volinity
                </h1>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <button
                  onClick={() => onNavigate("ngo-signup")}
                  className="text-gray-700 hover:text-purple-600 px-3 py-2 rounded-md font-medium transition-colors text-base lg:text-lg"
                >
                  NGO Partner
                </button>
                <button
                  onClick={() => onNavigate("contact")}
                  className="text-gray-700 hover:text-purple-600 px-3 py-2 rounded-md font-medium transition-colors text-base lg:text-lg"
                >
                  Contact
                </button>
                <button
                  onClick={() => onNavigate("about")}
                  className="text-gray-700 hover:text-purple-600 px-3 py-2 rounded-md font-medium transition-colors text-base lg:text-lg"
                >
                  About
                </button>
                <Button
                  onClick={handleStudentSignIn}
                  variant="ghost"
                  className="text-gray-700 hover:text-purple-600 px-3 py-2 rounded-md font-medium transition-colors text-base lg:text-lg"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => onNavigate("signin")}
                  className="bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-700 hover:to-teal-700 text-white py-2 rounded-full font-medium transition-all duration-300 text-base lg:text-xl px-4 lg:px-6"
                >
                  Sign Up
                </Button>
              </div>
            </div>
            <div className="md:hidden">
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleStudentSignIn}
                  variant="ghost"
                  className="text-gray-700 hover:text-purple-600 text-sm px-3 py-2"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => onNavigate("signin")}
                  className="bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-700 hover:to-teal-700 text-white py-2 rounded-full font-medium transition-all duration-300 text-sm px-4"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <svg className="absolute w-full h-full" viewBox="0 0 1200 800" fill="none">
            <defs>
              <linearGradient id="blob1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="blob2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id="blob3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.06" />
              </linearGradient>
            </defs>

            {/* Floating Blob 1 */}
            <ellipse cx="200" cy="150" rx="120" ry="80" fill="url(#blob1)" className="animate-pulse">
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 20,10; 0,0"
                dur="8s"
                repeatCount="indefinite"
              />
            </ellipse>

            {/* Floating Blob 2 */}
            <ellipse
              cx="1000"
              cy="200"
              rx="150"
              ry="100"
              fill="url(#blob2)"
              className="animate-pulse"
              style={{ animationDelay: "2s" }}
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; -15,20; 0,0"
                dur="10s"
                repeatCount="indefinite"
              />
            </ellipse>

            {/* Floating Blob 3 */}
            <ellipse
              cx="600"
              cy="400"
              rx="100"
              ry="60"
              fill="url(#blob3)"
              className="animate-pulse"
              style={{ animationDelay: "4s" }}
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 10,-15; 0,0"
                dur="12s"
                repeatCount="indefinite"
              />
            </ellipse>

            {/* Additional smaller blobs */}
            <circle
              cx="150"
              cy="500"
              r="40"
              fill="url(#blob1)"
              className="animate-pulse"
              style={{ animationDelay: "1s" }}
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; 8,12; 0,0"
                dur="6s"
                repeatCount="indefinite"
              />
            </circle>

            <circle
              cx="1100"
              cy="600"
              r="60"
              fill="url(#blob2)"
              className="animate-pulse"
              style={{ animationDelay: "3s" }}
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                values="0,0; -12,8; 0,0"
                dur="9s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-40 lg:px-10 relative z-10">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Volunteering Made{" "}
              <span className="bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">Simple</span>{" "}
              for Students
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-10 max-w-4xl mx-auto leading-relaxed px-4">
              Connect with trusted NGOs, earn verified service hours, and build a standout college portfolio.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-700 hover:to-teal-700 text-white px-8 py-4 text-base sm:text-lg font-semibold rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-purple-500/25"
                onClick={() => onNavigate("signin")}
              >
                Start Volunteering
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>

              
            </div>
          </div>
        </div>

        {/* Decorative Elements - keeping existing ones but making them more subtle */}
        <div className="absolute top-20 left-4 sm:left-10 w-16 h-16 sm:w-20 sm:h-20 bg-purple-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-4 sm:right-20 w-12 h-12 sm:w-16 sm:h-16 bg-teal-200 rounded-full opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-8 h-8 sm:w-12 sm:h-12 bg-orange-200 rounded-full opacity-30 animate-pulse delay-2000"></div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Why Choose Volinity?</h2>
            <p className="text-base sm:text-lg text-gray-600">
              Everything you need to build a standout volunteering portfolio.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <ScrollRevealCard key={index} delay={index * 100} direction="up">
                <div className="text-center p-4 sm:p-6 rounded-2xl bg-white hover:shadow-md transition-shadow shadow-md min-h-[220px] sm:min-h-[240px] flex flex-col justify-start">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gray-50 mb-4`}
                  >
                    <feature.icon className={`h-6 w-6 sm:h-8 sm:w-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
                </div>
              </ScrollRevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Volunteering Events Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Volunteering Events</h2>
            <p className="text-lg text-gray-600 mb-8">Find opportunities that match your interests and schedule</p>

            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-4xl mx-auto">
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="w-full sm:w-48 rounded-full">
                  <SelectValue placeholder="Select Area" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Areas</SelectItem>
                  <SelectItem value="koramangala">Koramangala</SelectItem>
                  <SelectItem value="indiranagar">Indiranagar</SelectItem>
                  <SelectItem value="whitefield">Whitefield</SelectItem>
                  <SelectItem value="jayanagar">Jayanagar</SelectItem>
                  <SelectItem value="btm-layout">BTM Layout</SelectItem>
                  <SelectItem value="electronic-city">Electronic City</SelectItem>
                  <SelectItem value="hebbal">Hebbal</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedCause} onValueChange={setSelectedCause}>
                <SelectTrigger className="w-full sm:w-48 rounded-full">
                  <SelectValue placeholder="Select Cause" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Causes</SelectItem>
                  <SelectItem value="environment">Environment</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="animal-welfare">Animal Welfare</SelectItem>
                  <SelectItem value="elderly-care">Elderly Care</SelectItem>
                </SelectContent>
              </Select>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full sm:w-48 rounded-full justify-start text-left font-normal bg-transparent"
                  >
                    <CalendarDays className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP") : "Select Date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Event Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {featuredEvents.map((event, index) => {
              const IconComponent = event.icon
              return (
                <ScrollRevealCard key={event.id} delay={index * 150} direction="up">
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0 shadow-lg">
                    <div className={`h-2 bg-gradient-to-r ${event.color}`}></div>
                    <CardHeader className="pb-4 p-4 sm:p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${event.color} flex-shrink-0`}>
                            <IconComponent className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                              {event.title}
                            </CardTitle>
                            <CardDescription className="text-sm sm:text-base text-gray-600 truncate">
                              {event.organization}
                            </CardDescription>
                          </div>
                        </div>
                        <Badge
                          variant="secondary"
                          className="bg-gray-100 text-gray-700 font-medium text-xs sm:text-sm flex-shrink-0 ml-2"
                        >
                          {event.casHours}h Service
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0 p-4 sm:p-6">
                      <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                          <span className="text-xs sm:text-sm truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                          <span className="text-xs sm:text-sm">{event.time}</span>
                        </div>
                      </div>
                      <Button
                        className={`w-full bg-gradient-to-r ${event.color} hover:opacity-90 text-white font-medium rounded-full transition-all duration-300 text-sm sm:text-base`}
                        onClick={() => onNavigate("signin")}
                      >
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollRevealCard>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 py-3 border-2 border-purple-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-300 bg-transparent"
              onClick={() => onNavigate("signin")}
            >
              View All Opportunities
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* NGO Partners Section */}
      <section className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Partners</h2>
            <p className="text-lg text-gray-600">
              We work with mission-driven organizations across Bangalore to help students give back.
            </p>
          </div>

          {/* NGO Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {[
              {
                id: 1,
                name: "Green Bangalore Foundation",
                mission:
                  "Creating a greener, more sustainable Bangalore through community-driven environmental initiatives.",
                logo: "🌱",
                causes: ["Environment", "Sustainability"],
                color: "from-green-400 to-green-600",
                bgColor: "bg-green-50",
                tagColor: "bg-green-100 text-green-800",
              },
              {
                id: 2,
                name: "Teach Forward",
                mission: "Empowering underprivileged children through quality education and mentorship programs.",
                logo: "📚",
                causes: ["Education", "Youth Development"],
                color: "from-blue-400 to-blue-600",
                bgColor: "bg-blue-50",
                tagColor: "bg-blue-100 text-blue-800",
              },
              {
                id: 3,
                name: "CARE",
                mission: "Compassionate Animal Rescue Enterprise working to protect and rehabilitate street animals.",
                logo: "🐾",
                causes: ["Animal Welfare", "Rescue"],
                color: "from-orange-400 to-orange-600",
                bgColor: "bg-orange-50",
                tagColor: "bg-orange-100 text-orange-800",
              },
              {
                id: 4,
                name: "AgeWell Foundation",
                mission: "Enhancing the quality of life for senior citizens through companionship and healthcare.",
                logo: "👥",
                causes: ["Elderly Care", "Healthcare"],
                color: "from-purple-400 to-purple-600",
                bgColor: "bg-purple-50",
                tagColor: "bg-purple-100 text-purple-800",
              },
              {
                id: 5,
                name: "Bangalore Food Bank",
                mission: "Fighting hunger and food waste by connecting surplus food with those in need.",
                logo: "🍽️",
                causes: ["Hunger Relief", "Community"],
                color: "from-red-400 to-red-600",
                bgColor: "bg-red-50",
                tagColor: "bg-red-100 text-red-800",
              },
              {
                id: 6,
                name: "Youth for Change",
                mission: "Using creative arts and public awareness campaigns to address social issues.",
                logo: "🎨",
                causes: ["Creativity", "Health"],
                color: "from-pink-400 to-pink-600",
                bgColor: "bg-pink-50",
                tagColor: "bg-pink-100 text-pink-800",
              },
            ]
              .slice(0, 6)
              .map((ngo, index) => (
                <ScrollRevealCard key={ngo.id} delay={index * 100} direction="up">
                  <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-0 shadow-lg bg-white">
                    <CardHeader className="pb-4 p-4 sm:p-6">
                      <div className="flex items-center gap-3 sm:gap-4 mb-3">
                        <div
                          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${ngo.bgColor} flex items-center justify-center text-xl sm:text-2xl shadow-sm flex-shrink-0`}
                        >
                          {ngo.logo}
                        </div>
                        <div className="flex-1 min-w-0">
                          <button
                            onClick={() => onNavigate("signin")}
                            className="text-left hover:text-purple-600 transition-colors w-full"
                          >
                            <CardTitle className="text-base sm:text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors truncate">
                              {ngo.name}
                            </CardTitle>
                          </button>
                        </div>
                      </div>
                      <CardDescription className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
                        {ngo.mission}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0 p-4 sm:p-6">
                      <div className="flex flex-wrap gap-1 sm:gap-2">
                        {ngo.causes.slice(0, 2).map((cause) => (
                          <Badge key={cause} variant="secondary" className={`text-xs ${ngo.tagColor}`}>
                            {cause}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </ScrollRevealCard>
              ))}
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 py-3 border-2 border-purple-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-300 bg-transparent"
              onClick={() => onNavigate("signin")}
            >
              View All NGOs
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Service Journey?</h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of students who are making a difference in their communities while completing their college
            requirements.
          </p>
          <Button
            size="lg"
            className="bg-white text-purple-600 hover:bg-gray-50 px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            onClick={() => onNavigate("signin")}
          >
            Get Started Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent mb-4">
                Volinity
              </h3>
              <p className="text-gray-400 mb-4">
                Empowering high school students to make a meaningful impact through volunteering while completing their
                Service requirements.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button
                    onClick={() => (isUserSignedUp ? onNavigate("explore") : onNavigate("signin"))}
                    className="hover:text-white transition-colors"
                  >
                    Explore Opportunities
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate("about")} className="hover:text-white transition-colors">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate("contact")} className="hover:text-white transition-colors">
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button className="hover:text-white transition-colors">Help Center</button>
                </li>
                <li>
                  <button className="hover:text-white transition-colors">Privacy Policy</button>
                </li>
                <li>
                  <button className="hover:text-white transition-colors">Terms of Service</button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Volinity. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
