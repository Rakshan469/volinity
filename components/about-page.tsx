"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { useState, useEffect } from "react"

interface AboutPageProps {
  onBack: () => void
}

export function AboutPage({ onBack }: AboutPageProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex justify-center items-center h-16">
            <Button
              variant="ghost"
              onClick={onBack}
              className="absolute left-0 flex items-center gap-2 text-gray-700 hover:text-purple-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
            <h1 className="font-bold bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent text-2xl sm:text-3xl">
              Volinity
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Section 1: Our Vision */}
        <section
          className={`mb-16 sm:mb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-teal-600 mx-auto rounded-full"></div>
          </div>
          <Card className="bg-gradient-to-br from-purple-50 to-teal-50 border-0 shadow-lg">
            <CardContent className="p-6 sm:p-8">
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed text-center">
                Volinity was created to make volunteering simple, credible, and impactful for students. We believe every
                student has the potential to create change they just need the right platform to begin.
              </p>
              <p className="text-lg sm:text-xl text-gray-700 leading-relaxed text-center mt-4">
                Our goal is to help students discover meaningful community service opportunities, connect directly with
                verified NGOs, and track their contributions all in one place.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Section 2: Our Mission */}
        <section
          className={`mb-16 sm:mb-20 transition-all duration-700 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-teal-600 mx-auto rounded-full"></div>
          </div>
          <Card className="bg-white border-0 shadow-lg">
            <CardContent className="p-6 sm:p-8">
              <p className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6 text-center">
                To make volunteering accessible, authentic, and rewarding for every student.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                Volinity connects young people with causes that match their interests, from animal welfare and
                environmental action to education and healthcare. We're turning community service from a checkbox into a
                chance to make a difference.
              </p>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 sm:p-8">
                <p className="text-base sm:text-lg text-gray-700 font-medium mb-4">Through Volinity, students can:</p>
                <ul className="space-y-3 text-base sm:text-lg text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold text-xl">•</span>
                    <span>Explore genuine volunteering opportunities online and in their city.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 font-bold text-xl">•</span>
                    <span>Partner with trusted NGOs and social organizations.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-purple-600 font-bold text-xl">•</span>
                    <span>Track and verify their volunteering hours for school or college requirements.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-teal-600 font-bold text-xl">•</span>
                    <span>Learn, grow, and make an impact while contributing to causes they care about.</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Section 3: Our Story */}
        <section
          className={`mb-16 sm:mb-20 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-teal-600 mx-auto rounded-full"></div>
          </div>
          <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 border-0 shadow-lg">
            <CardContent className="p-6 sm:p-8">
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                Volinity began as a student-led idea by a group of friends who noticed how difficult it was to find
                verified, meaningful volunteering opportunities. Many students wanted to give back but didn't know where
                to start.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                We built Volinity to change that a single, organized platform that connects students and NGOs,
                simplifies the process, and ensures every hour of effort counts.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Today, Volinity is growing through school networks, student communities, and NGO partnerships making
                volunteering accessible to everyone.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Section 4: Meet the Team */}
        <section
          className={`transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Meet the Team</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-teal-600 mx-auto rounded-full"></div>
            <p className="text-lg text-gray-600 mt-4">The students behind Volinity</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Team Member 1 */}
            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold mb-4">
                    RT
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Rohan Tengli</h3>
                  <p className="text-base sm:text-lg font-semibold text-purple-600 mb-2">Founder & CEO</p>
                  <p className="text-sm text-gray-600">The International School Bangalore (TISB), Class of 2027</p>
                </div>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  I&#39;m Rohan Tengli, a student at The International School Bangalore (Class of 2027) and the founder
                  of Volinity. I started Volinity to make volunteering more organized and accessible for students like
                  me those who want to contribute meaningfully while building experiences that matter. My goal is to
                  simplify the process of finding real opportunities, so students can focus on learning through action
                  and impact.
                </p>
              </CardContent>
            </Card>

            {/* Team Member 2 */}
            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold mb-4">
                    DN
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Daiwik Natarajan</h3>
                  <p className="text-base sm:text-lg font-semibold text-teal-600 mb-2">
                    Co-Founder & Head of Business Strategy
                  </p>
                  <p className="text-sm text-gray-600">Bangalore International School (BIS), Class of 2027</p>
                </div>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  I'm Daiwik Natarajan, a student at Bangalore International School (Class of 2027) and a co-founder of
                  Volinity. I focus on building partnerships and expanding Volinity's network of NGOs and schools. I
                  joined Volinity because I believe that when students are connected with the right opportunities, they
                  can create lasting change in their communities while developing skills that go far beyond the
                  classroom.
                </p>
              </CardContent>
            </Card>

            {/* Team Member 3 */}
            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold mb-4">
                    RM
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Rakshan Mehkal Mahesh</h3>
                  <p className="text-base sm:text-lg font-semibold text-blue-600 mb-2">
                    Co-Founder & Head of Technology
                  </p>
                  <p className="text-sm text-gray-600">Bangalore International School (BIS), Class of 2027</p>
                </div>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  I&#39;m Rakshan Mehkal Mahesh, a student at Bangalore International School (Class of 2027) and a
                  co-founder of Volinity. I handle the technology side of Volinity building and maintaining the platform
                  that powers it. I&#39;m passionate about using technology to make volunteering efficient, transparent,
                  and easy for students who want to get involved in real causes that matter.
                </p>
              </CardContent>
            </Card>

            {/* Team Member 4 */}
            <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 sm:p-8">
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white text-3xl sm:text-4xl font-bold mb-4">
                    PD
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">Prerana Deepak</h3>
                  <p className="text-base sm:text-lg font-semibold text-pink-600 mb-2">
                    Head of Marketing & Communications
                  </p>
                  <p className="text-sm text-gray-600">Inventure Academy, Class of 2027</p>
                </div>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  I'm Prerana Deepak, a student at Inventure Academy (Class of 2027) and the Head of Marketing at
                  Volinity. I manage how Volinity connects with students and NGOs through storytelling, social media,
                  and outreach. I joined Volinity to inspire more students to take part in volunteering and to show how
                  giving time can create real, visible impact in the world around us.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent mb-4">
              Volinity
            </h3>
            <p className="text-gray-400">Making volunteering simple, credible, and impactful for students.</p>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Volinity. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
