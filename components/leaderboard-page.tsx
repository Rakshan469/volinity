"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Trophy, Medal, Award, UserPlus, Crown } from "lucide-react"

const globalLeaderboardData = [
  {
    id: 1,
    rank: 1,
    name: "Sarah Chen",
    initials: "SC",
    totalHours: 78,
    eventsCompleted: 12,
    reflectionsWritten: 11,
    badgesEarned: 8,
    isCurrentUser: false,
    profileColor: "bg-blue-500",
  },
  {
    id: 2,
    rank: 2,
    name: "Alex Kumar",
    initials: "AK",
    totalHours: 65,
    eventsCompleted: 10,
    reflectionsWritten: 9,
    badgesEarned: 6,
    isCurrentUser: false,
    profileColor: "bg-green-500",
  },
  {
    id: 3,
    rank: 3,
    name: "Maya Patel",
    initials: "MP",
    totalHours: 58,
    eventsCompleted: 9,
    reflectionsWritten: 8,
    badgesEarned: 5,
    isCurrentUser: false,
    profileColor: "bg-purple-500",
  },
  {
    id: 4,
    rank: 4,
    name: "David Wilson",
    initials: "DW",
    totalHours: 52,
    eventsCompleted: 8,
    reflectionsWritten: 7,
    badgesEarned: 4,
    isCurrentUser: false,
    profileColor: "bg-orange-500",
  },
  {
    id: 5,
    rank: 5,
    name: "Rohan Tengli",
    initials: "RS",
    totalHours: 47,
    eventsCompleted: 7,
    reflectionsWritten: 6,
    badgesEarned: 3,
    isCurrentUser: true,
    profileColor: "bg-indigo-500",
  },
  {
    id: 6,
    rank: 6,
    name: "Emma Thompson",
    initials: "ET",
    totalHours: 43,
    eventsCompleted: 6,
    reflectionsWritten: 5,
    badgesEarned: 3,
    isCurrentUser: false,
    profileColor: "bg-pink-500",
  },
  {
    id: 7,
    rank: 7,
    name: "James Rodriguez",
    initials: "JR",
    totalHours: 39,
    eventsCompleted: 6,
    reflectionsWritten: 4,
    badgesEarned: 2,
    isCurrentUser: false,
    profileColor: "bg-teal-500",
  },
  {
    id: 8,
    rank: 8,
    name: "Lisa Wang",
    initials: "LW",
    totalHours: 35,
    eventsCompleted: 5,
    reflectionsWritten: 4,
    badgesEarned: 2,
    isCurrentUser: false,
    profileColor: "bg-red-500",
  },
  {
    id: 9,
    rank: 9,
    name: "Michael Brown",
    initials: "MB",
    totalHours: 32,
    eventsCompleted: 5,
    reflectionsWritten: 3,
    badgesEarned: 2,
    isCurrentUser: false,
    profileColor: "bg-yellow-500",
  },
  {
    id: 10,
    rank: 10,
    name: "Sophia Lee",
    initials: "SL",
    totalHours: 28,
    eventsCompleted: 4,
    reflectionsWritten: 3,
    badgesEarned: 1,
    isCurrentUser: false,
    profileColor: "bg-cyan-500",
  },
]

const friendsLeaderboardData = [
  {
    id: 2,
    rank: 1,
    name: "Alex Kumar",
    initials: "AK",
    totalHours: 65,
    eventsCompleted: 10,
    reflectionsWritten: 9,
    badgesEarned: 6,
    isCurrentUser: false,
    profileColor: "bg-green-500",
  },
  {
    id: 5,
    rank: 2,
    name: "Rohan Tengli",
    initials: "RS",
    totalHours: 47,
    eventsCompleted: 7,
    reflectionsWritten: 6,
    badgesEarned: 3,
    isCurrentUser: true,
    profileColor: "bg-indigo-500",
  },
  {
    id: 6,
    rank: 3,
    name: "Emma Thompson",
    initials: "ET",
    totalHours: 43,
    eventsCompleted: 6,
    reflectionsWritten: 5,
    badgesEarned: 3,
    isCurrentUser: false,
    profileColor: "bg-pink-500",
  },
  {
    id: 8,
    rank: 4,
    name: "Lisa Wang",
    initials: "LW",
    totalHours: 35,
    eventsCompleted: 5,
    reflectionsWritten: 4,
    badgesEarned: 2,
    isCurrentUser: false,
    profileColor: "bg-red-500",
  },
]

interface LeaderboardPageProps {
  onBack: () => void
}

export function LeaderboardPage({ onBack }: LeaderboardPageProps) {
  const [viewMode, setViewMode] = useState<"global" | "friends">("global")

  const currentData = viewMode === "global" ? globalLeaderboardData : friendsLeaderboardData
  const currentUser = currentData.find((user) => user.isCurrentUser)

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>
    }
  }

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white"
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500 text-white"
      case 3:
        return "bg-gradient-to-r from-amber-400 to-amber-600 text-white"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <Button
            variant="default"
            onClick={onBack}
            className="mb-4 md:mb-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 flex items-center justify-center gap-2 md:gap-3">
              <Trophy className="h-8 w-8 md:h-10 md:w-10 text-yellow-500" />
              Leaderboard
            </h1>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
              See how you rank in service hours and milestones.
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center mb-6 md:mb-8 px-4">
          <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200 w-full max-w-md">
            <div className="flex gap-1">
              <Button
                variant={viewMode === "global" ? "default" : "ghost"}
                onClick={() => setViewMode("global")}
                className={`rounded-full px-3 md:px-6 py-2 transition-all duration-300 flex-1 text-xs md:text-sm ${
                  viewMode === "global"
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <span className="hidden sm:inline">🌍 Global Leaderboard</span>
                <span className="sm:hidden">🌍 Global</span>
              </Button>
              <Button
                variant={viewMode === "friends" ? "default" : "ghost"}
                onClick={() => setViewMode("friends")}
                className={`rounded-full px-3 md:px-6 py-2 transition-all duration-300 flex-1 text-xs md:text-sm ${
                  viewMode === "friends"
                    ? "bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <span className="hidden sm:inline">👥 Friends Only</span>
                <span className="sm:hidden">👥 Friends</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Current User Highlight Card */}
        {currentUser && (
          <Card className="mb-4 md:mb-6 shadow-lg border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="flex items-center gap-2 text-base md:text-lg">
                <Trophy className="h-4 w-4 md:h-5 md:w-5 text-blue-600" />
                Your Current Ranking
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6 pt-0">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-center gap-3 md:gap-4">
                  <div
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${getRankBadgeColor(currentUser.rank)} flex items-center justify-center font-bold text-base md:text-lg flex-shrink-0`}
                  >
                    {currentUser.rank <= 3 ? getRankIcon(currentUser.rank) : `#${currentUser.rank}`}
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900">Rank #{currentUser.rank}</h3>
                    <p className="text-sm md:text-base text-gray-600">
                      {viewMode === "global" ? "out of all students" : "among your friends"}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 text-center">
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-blue-600">{currentUser.totalHours}h</div>
                    <div className="text-xs text-gray-500">Hours</div>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-green-600">{currentUser.eventsCompleted}</div>
                    <div className="text-xs text-gray-500">Events</div>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-purple-600">
                      {currentUser.reflectionsWritten}
                    </div>
                    <div className="text-xs text-gray-500">Reflections</div>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-orange-600">{currentUser.badgesEarned}</div>
                    <div className="text-xs text-gray-500">Badges</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Add Friends Button for Friends View */}
        {viewMode === "friends" && (
          <div className="mb-6 text-center">
            <Button variant="outline" className="rounded-full bg-transparent">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Friends
            </Button>
          </div>
        )}

        {/* Leaderboard Table */}
        <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader className="sticky top-0 bg-white/95 backdrop-blur-sm z-10 border-b p-4 md:p-6">
            <CardTitle className="flex items-center gap-2 text-base md:text-lg">
              <Trophy className="h-4 w-4 md:h-5 md:w-5 text-yellow-500" />
              {viewMode === "global" ? "Global Rankings" : "Friends Rankings"}
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              {viewMode === "global"
                ? `Top performers across all students (${currentData.length} total)`
                : `Your friends ranked by service hours (${currentData.length} friends)`}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {/* Desktop Table View */}
            <div className="hidden lg:block">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left py-3 md:py-4 px-4 md:px-6 font-semibold text-gray-700 text-sm md:text-base">
                      Rank
                    </th>
                    <th className="text-left py-3 md:py-4 px-4 md:px-6 font-semibold text-gray-700 text-sm md:text-base">
                      Student
                    </th>
                    <th className="text-center py-3 md:py-4 px-4 md:px-6 font-semibold text-gray-700 text-sm md:text-base">
                      Total Hours
                    </th>
                    <th className="text-center py-3 md:py-4 px-4 md:px-6 font-semibold text-gray-700 text-sm md:text-base">
                      Events
                    </th>
                    <th className="text-center py-3 md:py-4 px-4 md:px-6 font-semibold text-gray-700 text-sm md:text-base">
                      Reflections
                    </th>
                    <th className="text-center py-3 md:py-4 px-4 md:px-6 font-semibold text-gray-700 text-sm md:text-base">
                      Badges
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {currentData.map((user) => (
                    <tr
                      key={user.id}
                      className={`border-b hover:bg-gray-50 transition-colors ${
                        user.isCurrentUser ? "bg-blue-50 border-blue-200" : ""
                      }`}
                    >
                      <td className="py-3 md:py-4 px-4 md:px-6">
                        <div className="flex items-center gap-2">
                          {getRankIcon(user.rank)}
                          {user.isCurrentUser && (
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
                              You
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="py-3 md:py-4 px-4 md:px-6">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 md:w-10 md:h-10 rounded-full ${user.profileColor} flex items-center justify-center text-white font-semibold text-sm`}
                          >
                            {user.initials}
                          </div>
                          <span className="font-medium text-gray-900 text-sm md:text-base">{user.name}</span>
                        </div>
                      </td>
                      <td className="py-3 md:py-4 px-4 md:px-6 text-center">
                        <span className="text-base md:text-lg font-bold text-blue-600">{user.totalHours}h</span>
                      </td>
                      <td className="py-3 md:py-4 px-4 md:px-6 text-center">
                        <span className="text-base md:text-lg font-bold text-green-600">{user.eventsCompleted}</span>
                      </td>
                      <td className="py-3 md:py-4 px-4 md:px-6 text-center">
                        <span className="text-base md:text-lg font-bold text-purple-600">
                          {user.reflectionsWritten}
                        </span>
                      </td>
                      <td className="py-3 md:py-4 px-4 md:px-6 text-center">
                        <span className="text-base md:text-lg font-bold text-orange-600">{user.badgesEarned}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden space-y-3 md:space-y-4 p-4">
              {currentData.map((user) => (
                <Card
                  key={user.id}
                  className={`${user.isCurrentUser ? "border-2 border-blue-200 bg-blue-50" : "border border-gray-200"}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${getRankBadgeColor(user.rank)} flex items-center justify-center font-bold flex-shrink-0`}
                        >
                          {user.rank <= 3 ? getRankIcon(user.rank) : `#${user.rank}`}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm md:text-base">
                            <span className="truncate">{user.name}</span>
                            {user.isCurrentUser && (
                              <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs flex-shrink-0">
                                You
                              </Badge>
                            )}
                          </h3>
                          <div
                            className={`w-6 h-6 md:w-8 md:h-8 rounded-full ${user.profileColor} flex items-center justify-center text-white text-xs md:text-sm font-semibold mt-1`}
                          >
                            {user.initials}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:gap-4">
                      <div className="text-center">
                        <div className="text-lg md:text-xl font-bold text-blue-600">{user.totalHours}h</div>
                        <div className="text-xs text-gray-500">Total Hours</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg md:text-xl font-bold text-green-600">{user.eventsCompleted}</div>
                        <div className="text-xs text-gray-500">Events</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg md:text-xl font-bold text-purple-600">{user.reflectionsWritten}</div>
                        <div className="text-xs text-gray-500">Reflections</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg md:text-xl font-bold text-orange-600">{user.badgesEarned}</div>
                        <div className="text-xs text-gray-500">Badges</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stats Summary */}
        <Card className="mt-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-center">Leaderboard Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  {Math.max(...currentData.map((u) => u.totalHours))}h
                </div>
                <div className="text-sm text-gray-500">Top Hours</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {Math.round(currentData.reduce((sum, u) => sum + u.totalHours, 0) / currentData.length)}h
                </div>
                <div className="text-sm text-gray-500">Average Hours</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {currentData.reduce((sum, u) => sum + u.eventsCompleted, 0)}
                </div>
                <div className="text-sm text-gray-500">Total Events</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {currentData.reduce((sum, u) => sum + u.badgesEarned, 0)}
                </div>
                <div className="text-sm text-gray-500">Total Badges</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
