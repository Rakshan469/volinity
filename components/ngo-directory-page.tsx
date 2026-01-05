"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MapPin, Building2, Heart, Users, Calendar, Clock, Globe, Mail, Hash } from "lucide-react"

const ngos = [
  {
    id: 1,
    name: "Green Bangalore Foundation",
    mission:
      "Dedicated to creating a greener, more sustainable Bangalore through community-driven environmental initiatives.",
    about:
      "Founded in 2015, Green Bangalore Foundation has been at the forefront of urban environmental conservation. We work with local communities, schools, and businesses to create lasting green spaces and promote sustainable practices. Our initiatives include tree planting drives, urban gardening projects, and environmental education programs that have reached over 10,000 residents.",
    location: "Cubbon Park Area",
    address: "123 Green Street, Cubbon Park Area, Bangalore 560001",
    causes: ["Environment", "Sustainability"],
    logo: "🌱",
    color: "bg-green-50 border-green-200",
    tagColor: "bg-green-100 text-green-800",
    email: "contact@greenbangalore.org",
    website: "www.greenbangalore.org",
    social: "@GreenBangalore",
    events: [
      {
        id: 101,
        title: "Tree Planting at Cubbon Park",
        date: "2024-02-15",
        time: "07:00 AM - 11:00 AM",
        casHours: 4,
        cause: "Environment",
        strand: "Service",
      },
      {
        id: 102,
        title: "Urban Garden Workshop",
        date: "2024-02-20",
        time: "09:00 AM - 12:00 PM",
        casHours: 3,
        cause: "Environment",
        strand: "Service",
      },
    ],
  },
  {
    id: 2,
    name: "Teach Forward",
    mission: "Empowering underprivileged children through quality education and mentorship programs across Bangalore.",
    about:
      "Teach Forward bridges the educational gap by providing personalized tutoring and mentorship to under-resourced students. Since 2018, we've helped over 500 students improve their academic performance and develop essential life skills. Our volunteer tutors work one-on-one with students in math, science, English, and computer literacy.",
    location: "Indiranagar",
    address: "45 Education Lane, Indiranagar, Bangalore 560038",
    causes: ["Education", "Youth Development"],
    logo: "📚",
    color: "bg-blue-50 border-blue-200",
    tagColor: "bg-blue-100 text-blue-800",
    email: "hello@teachforward.in",
    website: "www.teachforward.in",
    social: "@TeachForwardBLR",
    events: [
      {
        id: 201,
        title: "Math Tutoring Session",
        date: "2024-02-17",
        time: "02:00 PM - 05:00 PM",
        casHours: 3,
        cause: "Education",
        strand: "Service",
      },
      {
        id: 202,
        title: "Computer Literacy Workshop",
        date: "2024-02-22",
        time: "10:00 AM - 01:00 PM",
        casHours: 3,
        cause: "Education",
        strand: "Service",
      },
    ],
  },
  {
    id: 3,
    name: "CARE",
    mission: "Compassionate Animal Rescue Enterprise working to protect and rehabilitate street animals in Bangalore.",
    about:
      "CARE has been rescuing, treating, and rehabilitating abandoned and injured animals since 2012. Our shelter houses over 200 animals at any given time, providing medical care, rehabilitation, and finding loving homes. We also run sterilization programs and animal welfare education initiatives throughout the city.",
    location: "Koramangala",
    address: "78 Animal Care Road, Koramangala, Bangalore 560034",
    causes: ["Animal Welfare", "Rescue"],
    logo: "🐾",
    color: "bg-orange-50 border-orange-200",
    tagColor: "bg-orange-100 text-orange-800",
    email: "rescue@carebangalore.org",
    website: "www.carebangalore.org",
    social: "@CAREBangalore",
    events: [
      {
        id: 301,
        title: "Animal Shelter Volunteering",
        date: "2024-02-20",
        time: "09:00 AM - 01:00 PM",
        casHours: 4,
        cause: "Animal Welfare",
        strand: "Service",
      },
      {
        id: 302,
        title: "Pet Adoption Drive",
        date: "2024-02-25",
        time: "10:00 AM - 04:00 PM",
        casHours: 6,
        cause: "Animal Welfare",
        strand: "Service",
      },
    ],
  },
  {
    id: 4,
    name: "AgeWell Foundation",
    mission:
      "Enhancing the quality of life for senior citizens through companionship, healthcare, and recreational activities.",
    about:
      "AgeWell Foundation is dedicated to supporting the physical, mental, and emotional well-being of senior citizens. Our programs include regular health check-ups, recreational activities, technology training, and companionship services. We serve over 300 elderly individuals across 5 centers in Bangalore.",
    location: "Jayanagar",
    address: "92 Senior Care Avenue, Jayanagar, Bangalore 560011",
    causes: ["Elderly Care", "Healthcare"],
    logo: "👥",
    color: "bg-purple-50 border-purple-200",
    tagColor: "bg-purple-100 text-purple-800",
    email: "care@agewell.org.in",
    website: "www.agewell.org.in",
    social: "@AgeWellBLR",
    events: [
      {
        id: 401,
        title: "Senior Citizen Activity Day",
        date: "2024-02-22",
        time: "10:00 AM - 02:00 PM",
        casHours: 4,
        cause: "Elderly Care",
        strand: "Service",
      },
      {
        id: 402,
        title: "Technology Training for Seniors",
        date: "2024-02-28",
        time: "11:00 AM - 01:00 PM",
        casHours: 2,
        cause: "Elderly Care",
        strand: "Service",
      },
    ],
  },
  {
    id: 5,
    name: "Bangalore Food Bank",
    mission:
      "Fighting hunger and food waste by connecting surplus food with those in need across Bangalore communities.",
    about:
      "Bangalore Food Bank addresses food insecurity by rescuing surplus food from restaurants, events, and grocery stores, then distributing nutritious meals to those in need. Since 2016, we've distributed over 2 million meals and diverted 500 tons of food from landfills while feeding hungry families.",
    location: "MG Road",
    address: "156 Food Distribution Center, MG Road, Bangalore 560001",
    causes: ["Hunger Relief", "Community"],
    logo: "🍽️",
    color: "bg-red-50 border-red-200",
    tagColor: "bg-red-100 text-red-800",
    email: "info@bangalorefoodbank.org",
    website: "www.bangalorefoodbank.org",
    social: "@BLRFoodBank",
    events: [
      {
        id: 501,
        title: "Community Kitchen Volunteering",
        date: "2024-02-24",
        time: "11:00 AM - 02:00 PM",
        casHours: 3,
        cause: "Hunger Relief",
        strand: "Service",
      },
      {
        id: 502,
        title: "Food Distribution Drive",
        date: "2024-02-26",
        time: "08:00 AM - 12:00 PM",
        casHours: 4,
        cause: "Hunger Relief",
        strand: "Service",
      },
    ],
  },
  {
    id: 6,
    name: "Youth for Change",
    mission:
      "Using creative arts and public awareness campaigns to address social issues and promote community health.",
    about:
      "Youth for Change empowers young artists to create meaningful social impact through public art, awareness campaigns, and community workshops. Our projects focus on mental health awareness, environmental consciousness, and social justice, reaching thousands of people through creative expression and community engagement.",
    location: "Church Street",
    address: "34 Creative Hub, Church Street, Bangalore 560001",
    causes: ["Creativity", "Health", "Awareness"],
    logo: "🎨",
    color: "bg-pink-50 border-pink-200",
    tagColor: "bg-pink-100 text-pink-800",
    email: "create@youthforchange.in",
    website: "www.youthforchange.in",
    social: "@YouthForChangeBLR",
    events: [
      {
        id: 601,
        title: "Public Art for Mental Health",
        date: "2024-02-26",
        time: "09:00 AM - 12:00 PM",
        casHours: 3,
        cause: "Health",
        strand: "Creativity",
      },
      {
        id: 602,
        title: "Community Mural Project",
        date: "2024-03-02",
        time: "10:00 AM - 03:00 PM",
        casHours: 5,
        cause: "Awareness",
        strand: "Creativity",
      },
    ],
  },
]

interface NGODirectoryPageProps {
  onBack: () => void
}

export function NGODirectoryPage({ onBack }: NGODirectoryPageProps) {
  const [selectedNgo, setSelectedNgo] = useState<number | null>(null)

  // Show NGO profile if one is selected
  if (selectedNgo) {
    const ngo = ngos.find((n) => n.id === selectedNgo)
    if (!ngo) return null

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" onClick={() => setSelectedNgo(null)} className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to NGO Directory
          </Button>

          {/* NGO Profile Header */}
          <Card className={`mb-8 shadow-lg border-2 ${ngo.color}`}>
            <CardHeader className="pb-6">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-lg">
                  {ngo.logo}
                </div>
                <div className="flex-1">
                  <CardTitle className="text-3xl mb-2">{ngo.name}</CardTitle>
                  <p className="text-xl text-gray-700 font-medium mb-4">{ngo.mission}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {ngo.causes.map((cause) => (
                      <Badge key={cause} className={ngo.tagColor}>
                        {cause}
                      </Badge>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>{ngo.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span className="text-blue-600">{ngo.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-gray-500" />
                      <span className="text-blue-600">{ngo.website}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Hash className="h-4 w-4 text-gray-500" />
                      <span className="text-blue-600">{ngo.social}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* About Section */}
          <Card className="mb-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>About {ngo.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">{ngo.about}</p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="mb-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Office Address</h4>
                  <p className="text-gray-600">{ngo.address}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Get in Touch</h4>
                  <div className="space-y-1">
                    <p className="text-gray-600">Email: {ngo.email}</p>
                    <p className="text-gray-600">Website: {ngo.website}</p>
                    <p className="text-gray-600">Social: {ngo.social}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Upcoming Volunteering Opportunities</CardTitle>
              <CardDescription>Join {ngo.name} in making a difference</CardDescription>
            </CardHeader>
            <CardContent>
              {ngo.events.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {ngo.events.map((event) => (
                    <Card key={event.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <CardTitle className="text-lg">{event.title}</CardTitle>
                          <Badge variant="secondary">{event.casHours}h CAS</Badge>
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
                          <Button className="flex-1">Apply Now</Button>
                          <Button variant="outline" size="sm">
                            Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No upcoming events at the moment. Check back soon!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  // Original NGO Directory view
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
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
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Meet Our Partner NGOs</h1>
            <p className="text-lg text-gray-600">Learn about the organizations making change happen in Bangalore</p>
          </div>
        </div>

        {/* NGO Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ngos.map((ngo) => (
            <Card
              key={ngo.id}
              className={`shadow-lg border-2 hover:shadow-xl transition-all duration-200 hover:scale-105 ${ngo.color}`}
            >
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center text-3xl shadow-md">
                  {ngo.logo}
                </div>
                <CardTitle className="text-xl font-bold text-gray-900">{ngo.name}</CardTitle>
                <CardDescription className="text-sm text-gray-600 leading-relaxed">{ngo.mission}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{ngo.location}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {ngo.causes.map((cause) => (
                    <Badge key={cause} variant="secondary" className={`text-xs ${ngo.tagColor}`}>
                      {cause}
                    </Badge>
                  ))}
                </div>

                <Button className="w-full mt-4 bg-transparent" variant="outline" onClick={() => setSelectedNgo(ngo.id)}>
                  <Building2 className="h-4 w-4 mr-2" />
                  View Profile
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <Card className="mt-8 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <Heart className="h-6 w-6 text-red-500" />
              Our Impact Together
            </CardTitle>
            <CardDescription>Working with amazing partners across Bangalore</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600">6</div>
                <div className="text-sm text-gray-500">Partner NGOs</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">150+</div>
                <div className="text-sm text-gray-500">Active Volunteers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">25+</div>
                <div className="text-sm text-gray-500">Monthly Events</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600">500+</div>
                <div className="text-sm text-gray-500">Hours Contributed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="mt-6 shadow-lg border-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <CardContent className="text-center py-8">
            <h3 className="text-2xl font-bold mb-2">Ready to Make a Difference?</h3>
            <p className="text-blue-100 mb-4">Join thousands of students creating positive change in Bangalore</p>
            <Button onClick={onBack} variant="secondary" size="lg">
              <Users className="h-4 w-4 mr-2" />
              Start Volunteering Today
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
