"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  ArrowLeft,
  Trophy,
  Star,
  BookOpen,
  Globe,
  Heart,
  Users,
  Calendar,
  Target,
  Zap,
  Award,
  Lock,
} from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  bgColor: string
  borderColor: string
  unlocked: boolean
  progress?: number
  maxProgress?: number
  category: "hours" | "consistency" | "impact" | "special"
}

const achievements: Achievement[] = [
  {
    id: "first-steps",
    title: "First Steps",
    description: "Complete your first volunteering event",
    icon: Star,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    unlocked: true,
    category: "special",
  },
  {
    id: "10-hours",
    title: "10 Hours Completed",
    description: "For completing 10 hours of service",
    icon: Trophy,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    unlocked: true,
    category: "hours",
  },
  {
    id: "25-hours",
    title: "Quarter Century",
    description: "Reach 25 hours of total volunteering",
    icon: Award,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    unlocked: true,
    category: "hours",
  },
  {
    id: "50-hours",
    title: "Half Century Hero",
    description: "Complete 50 hours of community service",
    icon: Trophy,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    unlocked: false,
    progress: 47,
    maxProgress: 50,
    category: "hours",
  },
  {
    id: "environmental-advocate",
    title: "Environmental Advocate",
    description: "Participate in 5 environmental events",
    icon: Globe,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    unlocked: false,
    progress: 3,
    maxProgress: 5,
    category: "impact",
  },
  {
    id: "tutor",
    title: "Tutor",
    description: "Complete 3 education-related volunteering activities",
    icon: BookOpen,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    unlocked: true,
    category: "impact",
  },
  {
    id: "consistency-champion",
    title: "Consistency Champion",
    description: "Volunteer for 3 consecutive weeks",
    icon: Calendar,
    color: "text-teal-600",
    bgColor: "bg-teal-50",
    borderColor: "border-teal-200",
    unlocked: false,
    progress: 2,
    maxProgress: 3,
    category: "consistency",
  },
  {
    id: "community-helper",
    title: "Community Helper",
    description: "Help 5 different organizations",
    icon: Users,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-200",
    unlocked: false,
    progress: 4,
    maxProgress: 5,
    category: "impact",
  },
  {
    id: "early-bird",
    title: "Early Bird",
    description: "Complete 5 morning volunteering sessions",
    icon: Zap,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    unlocked: false,
    progress: 2,
    maxProgress: 5,
    category: "special",
  },
  {
    id: "heart-of-gold",
    title: "Heart of Gold",
    description: "Receive 10 positive feedback ratings",
    icon: Heart,
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    unlocked: false,
    progress: 7,
    maxProgress: 10,
    category: "special",
  },
  {
    id: "goal-crusher",
    title: "Goal Crusher",
    description: "Complete your CAS hour requirements",
    icon: Target,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    unlocked: false,
    progress: 47,
    maxProgress: 50,
    category: "hours",
  },
  {
    id: "reflection-master",
    title: "Reflection Master",
    description: "Submit 10 thoughtful reflections",
    icon: BookOpen,
    color: "text-violet-600",
    bgColor: "bg-violet-50",
    borderColor: "border-violet-200",
    unlocked: false,
    progress: 6,
    maxProgress: 10,
    category: "special",
  },
]

interface AchievementsPageProps {
  onBack: () => void
}

export function AchievementsPage({ onBack }: AchievementsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [hoveredAchievement, setHoveredAchievement] = useState<string | null>(null)

  const categories = [
    { id: "all", label: "All Badges", count: achievements.length },
    { id: "hours", label: "Hours", count: achievements.filter((a) => a.category === "hours").length },
    { id: "impact", label: "Impact", count: achievements.filter((a) => a.category === "impact").length },
    { id: "consistency", label: "Consistency", count: achievements.filter((a) => a.category === "consistency").length },
    { id: "special", label: "Special", count: achievements.filter((a) => a.category === "special").length },
  ]

  const filteredAchievements =
    selectedCategory === "all" ? achievements : achievements.filter((a) => a.category === selectedCategory)

  const unlockedCount = achievements.filter((a) => a.unlocked).length
  const totalCount = achievements.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="default"
            onClick={onBack}
            className="mb-6 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Your Achievements</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
              Reach milestones for your volunteer work and unlock new badges.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-600">
                  {unlockedCount} of {totalCount} badges earned
                </span>
              </div>
              <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
              <span className="text-gray-500">{Math.round((unlockedCount / totalCount) * 100)}% complete</span>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200">
            <div className="flex gap-1">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "ghost"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${
                    selectedCategory === category.id
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {category.label} ({category.count})
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map((achievement) => {
            const IconComponent = achievement.icon
            const isHovered = hoveredAchievement === achievement.id

            return (
              <Card
                key={achievement.id}
                className={`relative overflow-hidden transition-all duration-300 cursor-pointer border-2 ${
                  achievement.unlocked
                    ? `${achievement.borderColor} shadow-lg hover:shadow-xl hover:scale-105`
                    : "border-gray-200 shadow-md hover:shadow-lg"
                } ${isHovered ? "transform scale-105" : ""}`}
                onMouseEnter={() => setHoveredAchievement(achievement.id)}
                onMouseLeave={() => setHoveredAchievement(null)}
              >
                {/* Unlock Animation Overlay */}
                {achievement.unlocked && (
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-transparent pointer-events-none"></div>
                )}

                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`p-3 rounded-full ${achievement.unlocked ? achievement.bgColor : "bg-gray-100"} transition-all duration-300`}
                    >
                      <IconComponent
                        className={`h-8 w-8 ${achievement.unlocked ? achievement.color : "text-gray-400"} transition-all duration-300`}
                      />
                    </div>
                    {achievement.unlocked ? (
                      <Badge className="bg-green-100 text-green-800 animate-in fade-in duration-500">
                        <Award className="h-3 w-3 mr-1" />
                        Unlocked
                      </Badge>
                    ) : (
                      <div className="flex items-center gap-1 text-gray-400">
                        <Lock className="h-4 w-4" />
                        <span className="text-xs">Locked</span>
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <CardTitle
                    className={`text-lg mb-2 ${achievement.unlocked ? "text-gray-900" : "text-gray-500"} transition-colors duration-300`}
                  >
                    {achievement.title}
                  </CardTitle>
                  <CardDescription
                    className={`text-sm mb-4 ${achievement.unlocked ? "text-gray-600" : "text-gray-400"} transition-colors duration-300`}
                  >
                    {achievement.description}
                  </CardDescription>

                  {/* Progress Bar for Locked Achievements */}
                  {!achievement.unlocked && achievement.progress !== undefined && achievement.maxProgress && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Progress</span>
                        <span>
                          {achievement.progress}/{achievement.maxProgress}
                        </span>
                      </div>
                      <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                      <p className="text-xs text-gray-500 mt-2">
                        {achievement.maxProgress - achievement.progress} more to unlock!
                      </p>
                    </div>
                  )}

                  {/* Unlock Message for Locked Achievements */}
                  {!achievement.unlocked && !achievement.progress && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-xs text-gray-600 text-center">Keep volunteering to unlock this badge!</p>
                    </div>
                  )}

                  {/* Tooltip on Hover */}
                  {isHovered && !achievement.unlocked && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg shadow-lg z-10 whitespace-nowrap animate-in fade-in duration-200">
                      {achievement.progress !== undefined
                        ? `${achievement.maxProgress! - achievement.progress} more to unlock`
                        : "Complete the requirements to unlock"}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredAchievements.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No badges in this category</h3>
            <p className="text-gray-500">Try selecting a different category to see more achievements.</p>
          </div>
        )}

        {/* Achievement Stats */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Achievement Progress</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.slice(1).map((category) => {
              const categoryAchievements = achievements.filter((a) => a.category === category.id)
              const unlockedInCategory = categoryAchievements.filter((a) => a.unlocked).length
              const percentage = Math.round((unlockedInCategory / categoryAchievements.length) * 100)

              return (
                <div key={category.id} className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{percentage}%</div>
                  <div className="text-sm text-gray-600 mb-2">{category.label}</div>
                  <Progress value={percentage} className="h-2" />
                  <div className="text-xs text-gray-500 mt-1">
                    {unlockedInCategory}/{categoryAchievements.length}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
