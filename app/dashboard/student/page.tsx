"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useLanguage } from "@/components/language-context"
import { Calendar, Clock, TrendingUp, Award, BookOpen, LogOut, Play, Eye } from "lucide-react"
import Link from "next/link"

const dummyGrades = [
  {
    id: "1",
    title: "Theoretical Exam 1",
    score: 890,
    total: 900,
    color: "bg-teal-50",
    date: "2024-01-15",
    percentage: 98.9,
    allowReview: true,
  },
  {
    id: "2",
    title: "Practical Exam 1",
    score: 345,
    total: 405,
    color: "bg-teal-50",
    date: "2024-01-20",
    percentage: 85.2,
    allowReview: false,
  },
  {
    id: "3",
    title: "Theoretical Exam 2",
    score: 730,
    total: 750,
    color: "bg-teal-50",
    date: "2024-02-10",
    percentage: 97.3,
    allowReview: true,
  },
  {
    id: "4",
    title: "Practical Exam 2",
    score: 673,
    total: 850,
    color: "bg-teal-50",
    date: "2024-02-15",
    percentage: 79.2,
    allowReview: false,
  },
]

const upcomingExams = [
  {
    id: "1",
    title: "Midterm Theoretical",
    date: "2024-03-15",
    time: "10:00 AM",
    duration: "2 hours",
    type: "Theoretical",
    isAvailable: true,
  },
  {
    id: "2",
    title: "Lab Practical Assessment",
    date: "2024-03-20",
    time: "2:00 PM",
    duration: "3 hours",
    type: "Practical",
    isAvailable: true,
  },
  {
    id: "3",
    title: "Final Project Presentation",
    date: "2024-04-05",
    time: "9:00 AM",
    duration: "1 hour",
    type: "Project",
    isAvailable: false,
  },
]

export default function StudentDashboardPage() {
  const { currentContent, language } = useLanguage()

  const averageGrade = dummyGrades.reduce((sum, grade) => sum + grade.percentage, 0) / dummyGrades.length
  const highestGrade = Math.max(...dummyGrades.map((grade) => grade.percentage))
  const totalExams = dummyGrades.length

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="font-montserrat text-3xl font-extrabold text-teal-700">
          {currentContent.auth.studentDashboard.title}
        </h1>
        <Button variant="outline" className="bg-red-500 text-white hover:bg-red-600">
          <LogOut className="h-4 w-4 mr-2" />
          {currentContent.auth.studentDashboard.signOut}
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-purple-200 hover:shadow-lg transition-shadow bg-purple-50/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700">Average Grade</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-700">{averageGrade.toFixed(1)}%</div>
            <p className="text-xs text-gray-600">Based on {totalExams} exams</p>
          </CardContent>
        </Card>

        <Card className="border-purple-200 hover:shadow-lg transition-shadow bg-purple-50/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700">Highest Score</CardTitle>
            <Award className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-700">{highestGrade.toFixed(1)}%</div>
            <p className="text-xs text-gray-600">Your best performance</p>
          </CardContent>
        </Card>

        <Card className="border-purple-200 hover:shadow-lg transition-shadow bg-purple-50/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700">Completed Exams</CardTitle>
            <BookOpen className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-teal-700">{totalExams}</div>
            <p className="text-xs text-gray-600">Exams taken this semester</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12">
        <h2 className="font-inter text-2xl font-bold text-teal-700 md:text-3xl mb-6">Upcoming Exams</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {upcomingExams.map((exam, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-purple-700">{exam.title}</CardTitle>
                  <Badge
                    className={
                      exam.type === "Theoretical"
                        ? "bg-purple-100 text-purple-700 hover:bg-purple-200"
                        : exam.type === "Practical"
                          ? "bg-teal-100 text-teal-700 hover:bg-teal-200"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }
                  >
                    {exam.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-2 text-purple-600" />
                    {exam.date}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2 text-purple-600" />
                    {exam.time} ({exam.duration})
                  </div>
                  <div className="pt-2">
                    {exam.isAvailable ? (
                      <Link href={`/dashboard/student/exam/${exam.id}`}>
                        <Button className="w-full bg-teal-500 hover:bg-teal-600">
                          <Play className="w-4 h-4 mr-2" />
                          Start Exam
                        </Button>
                      </Link>
                    ) : (
                      <Button disabled className="w-full">
                        Not Available Yet
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="font-inter text-2xl font-bold text-teal-700 md:text-3xl mb-6">Recent Grades</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {dummyGrades.map((grade, index) => (
            <Card key={grade.title} className="hover:shadow-lg transition-shadow border-purple-200 bg-purple-50/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg text-purple-700">{grade.title}</CardTitle>
                  <Badge
                    className={
                      grade.percentage >= 90
                        ? "bg-purple-100 text-purple-700 hover:bg-purple-200"
                        : grade.percentage >= 80
                          ? "bg-teal-100 text-teal-700 hover:bg-teal-200"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }
                  >
                    {grade.percentage.toFixed(1)}%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">
                      Score: {grade.score}/{grade.total}
                    </span>
                    <span className="text-gray-500">{grade.date}</span>
                  </div>
                  <Progress
                    value={grade.percentage}
                    className="h-2 bg-gray-200 [&>div]:bg-gradient-to-r [&>div]:from-purple-500 [&>div]:to-purple-400"
                  />
                  <div className="pt-2">
                    {grade.allowReview ? (
                      <Link href={`/dashboard/student/review/${grade.id}`}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full border-teal-200 text-teal-700 hover:bg-teal-50 bg-transparent"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Review Exam
                        </Button>
                      </Link>
                    ) : (
                      <Button size="sm" variant="outline" disabled className="w-full bg-transparent">
                        <Eye className="w-4 h-4 mr-2" />
                        Review Not Available
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
