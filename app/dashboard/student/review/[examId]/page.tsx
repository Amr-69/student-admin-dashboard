"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, CheckCircle, XCircle, AlertCircle, MessageSquare } from "lucide-react"

interface Question {
  id: string
  type: "mcq" | "open-ended" | "true-false"
  question: string
  options?: string[]
  correctAnswer?: string | number
  points: number
}

interface ExamReview {
  id: string
  title: string
  description: string
  questions: Question[]
  studentAnswers: { questionId: string; answer: string | number }[]
  results: {
    totalScore: number
    maxScore: number
    percentage: number
    feedback?: string
    questionResults: {
      questionId: string
      isCorrect: boolean
      earnedPoints: number
      maxPoints: number
      feedback?: string
    }[]
  }
  submittedAt: string
  gradedAt: string
  allowReview: boolean
}

// Mock exam review data
const mockExamReviews: Record<string, ExamReview> = {
  "1": {
    id: "1",
    title: "Midterm Programming Exam",
    description: "Comprehensive exam covering programming fundamentals, data structures, and algorithms",
    questions: [
      {
        id: "q1",
        type: "mcq",
        question: "What is the time complexity of binary search in a sorted array?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        correctAnswer: 1,
        points: 5,
      },
      {
        id: "q2",
        type: "open-ended",
        question:
          "Explain the difference between a stack and a queue data structure. Provide examples of when you would use each.",
        points: 10,
      },
      {
        id: "q3",
        type: "true-false",
        question:
          "In object-oriented programming, inheritance allows a class to inherit properties and methods from multiple parent classes in Java.",
        correctAnswer: "false",
        points: 3,
      },
      {
        id: "q4",
        type: "mcq",
        question: "Which sorting algorithm has the best average-case time complexity?",
        options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
        correctAnswer: 2,
        points: 5,
      },
      {
        id: "q5",
        type: "open-ended",
        question:
          "Write a recursive function to calculate the factorial of a number. Explain how recursion works in this context.",
        points: 15,
      },
    ],
    studentAnswers: [
      { questionId: "q1", answer: 1 }, // Correct
      {
        questionId: "q2",
        answer:
          "Stack follows LIFO principle while Queue follows FIFO. Stack is used for function calls, undo operations. Queue is used for task scheduling, breadth-first search.",
      },
      { questionId: "q3", answer: "false" }, // Correct
      { questionId: "q4", answer: 2 }, // Correct
      {
        questionId: "q5",
        answer:
          "function factorial(n) { if (n <= 1) return 1; return n * factorial(n-1); } Recursion works by breaking down the problem into smaller subproblems.",
      },
    ],
    results: {
      totalScore: 33,
      maxScore: 38,
      percentage: 86.8,
      feedback:
        "Good understanding of data structures and algorithms. Your recursive implementation is correct and well-explained.",
      questionResults: [
        { questionId: "q1", isCorrect: true, earnedPoints: 5, maxPoints: 5 },
        {
          questionId: "q2",
          isCorrect: true,
          earnedPoints: 8,
          maxPoints: 10,
          feedback: "Good explanation, but could include more specific examples.",
        },
        { questionId: "q3", isCorrect: true, earnedPoints: 3, maxPoints: 3 },
        { questionId: "q4", isCorrect: true, earnedPoints: 5, maxPoints: 5 },
        {
          questionId: "q5",
          isCorrect: true,
          earnedPoints: 12,
          maxPoints: 15,
          feedback: "Correct implementation. Explanation could be more detailed about the call stack.",
        },
      ],
    },
    submittedAt: "2024-02-15T11:30:00Z",
    gradedAt: "2024-02-16T09:15:00Z",
    allowReview: true,
  },
}

export default function ExamReviewPage() {
  const params = useParams()
  const router = useRouter()
  const examId = params.examId as string

  const [examReview, setExamReview] = useState<ExamReview | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  useEffect(() => {
    const reviewData = mockExamReviews[examId]
    if (reviewData && reviewData.allowReview) {
      setExamReview(reviewData)
    }
  }, [examId])

  if (!examReview) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Review Not Available</h1>
          <p className="text-gray-600 mb-4">
            This exam review is not available or has been disabled by your instructor.
          </p>
          <Button onClick={() => router.push("/dashboard/student")} className="bg-teal-500 hover:bg-teal-600">
            Back to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  const currentQuestion = examReview.questions[currentQuestionIndex]
  const currentAnswer = examReview.studentAnswers.find((a) => a.questionId === currentQuestion.id)
  const currentResult = examReview.results.questionResults.find((r) => r.questionId === currentQuestion.id)

  const getScoreColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 80) return "text-teal-600"
    if (percentage >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard/student")}
              className="border-purple-200 text-purple-700 hover:bg-purple-50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-teal-700">{examReview.title} - Review</h1>
              <p className="text-gray-600">{examReview.description}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-bold text-teal-700">
                  {examReview.results.totalScore}/{examReview.results.maxScore}
                </span>
                <Badge className={`${getScoreColor(examReview.results.percentage)} bg-transparent border-current`}>
                  {examReview.results.percentage.toFixed(1)}%
                </Badge>
              </div>
              <p className="text-sm text-gray-500">Graded on {new Date(examReview.gradedAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Question Navigation Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-lg text-purple-700">Questions</CardTitle>
                <div className="space-y-2">
                  <Progress
                    value={(examReview.results.totalScore / examReview.results.maxScore) * 100}
                    className="h-2"
                  />
                  <p className="text-sm text-gray-600">
                    Score: {examReview.results.totalScore}/{examReview.results.maxScore}
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 lg:grid-cols-3 gap-2">
                  {examReview.questions.map((_, index) => {
                    const result = examReview.results.questionResults.find(
                      (r) => r.questionId === examReview.questions[index].id,
                    )
                    const isCurrent = index === currentQuestionIndex
                    return (
                      <Button
                        key={index}
                        size="sm"
                        variant={isCurrent ? "default" : "outline"}
                        className={`
                          ${isCurrent ? "bg-teal-500 hover:bg-teal-600" : ""}
                          ${result?.isCorrect && !isCurrent ? "border-green-300 bg-green-50 text-green-700 hover:bg-green-100" : ""}
                          ${!result?.isCorrect && !isCurrent ? "border-red-300 bg-red-50 text-red-700 hover:bg-red-100" : ""}
                        `}
                        onClick={() => setCurrentQuestionIndex(index)}
                      >
                        {index + 1}
                        {result?.isCorrect ? (
                          <CheckCircle className="w-3 h-3 ml-1" />
                        ) : (
                          <XCircle className="w-3 h-3 ml-1" />
                        )}
                      </Button>
                    )
                  })}
                </div>

                {/* Overall Feedback */}
                {examReview.results.feedback && (
                  <div className="mt-6 pt-4 border-t">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-medium text-purple-700">Instructor Feedback</span>
                    </div>
                    <p className="text-sm text-gray-700 bg-purple-50 p-3 rounded-lg">{examReview.results.feedback}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Question Review Area */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl text-purple-700">
                      Question {currentQuestionIndex + 1} of {examReview.questions.length}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="border-teal-200 text-teal-700">
                        {currentQuestion.type.toUpperCase()}
                      </Badge>
                      <Badge variant="secondary">
                        {currentResult?.earnedPoints || 0}/{currentQuestion.points} points
                      </Badge>
                      {currentResult?.isCorrect ? (
                        <Badge className="bg-green-500">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Correct
                        </Badge>
                      ) : (
                        <Badge variant="destructive">
                          <XCircle className="w-3 h-3 mr-1" />
                          Incorrect
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="prose max-w-none">
                  <p className="text-lg text-gray-800 leading-relaxed">{currentQuestion.question}</p>
                </div>

                {/* Student Answer */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-purple-700">Your Answer</h3>
                  <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-l-purple-300">
                    {currentQuestion.type === "mcq" && currentQuestion.options ? (
                      <div className="space-y-2">
                        {currentQuestion.options.map((option, index) => (
                          <div
                            key={index}
                            className={`p-3 rounded-lg border ${
                              currentAnswer?.answer === index
                                ? currentResult?.isCorrect
                                  ? "bg-green-50 border-green-300 text-green-800"
                                  : "bg-red-50 border-red-300 text-red-800"
                                : "bg-white border-gray-200"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              {currentAnswer?.answer === index &&
                                (currentResult?.isCorrect ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600" />
                                ))}
                              <span className="font-medium">Option {index + 1}:</span>
                              <span>{option}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : currentQuestion.type === "true-false" ? (
                      <div className="flex items-center gap-2">
                        {currentResult?.isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                        <span className="text-lg font-medium">
                          {currentAnswer?.answer?.toString() || "No answer provided"}
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          {currentResult?.isCorrect ? (
                            <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600 mt-1" />
                          )}
                          <p className="text-gray-800 whitespace-pre-wrap">
                            {currentAnswer?.answer?.toString() || "No answer provided"}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Correct Answer (for MCQ and True/False) */}
                {(currentQuestion.type === "mcq" || currentQuestion.type === "true-false") && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-teal-700">Correct Answer</h3>
                    <div className="p-4 bg-teal-50 rounded-lg border-l-4 border-l-teal-500">
                      {currentQuestion.type === "mcq" && currentQuestion.options ? (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-teal-600" />
                          <span className="font-medium">Option {(currentQuestion.correctAnswer as number) + 1}:</span>
                          <span>{currentQuestion.options[currentQuestion.correctAnswer as number]}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-teal-600" />
                          <span className="text-lg font-medium">{currentQuestion.correctAnswer?.toString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Question Feedback */}
                {currentResult?.feedback && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-purple-700">Instructor Feedback</h3>
                    <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-l-purple-500">
                      <div className="flex items-start gap-2">
                        <MessageSquare className="w-5 h-5 text-purple-600 mt-1" />
                        <p className="text-gray-800">{currentResult.feedback}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                    disabled={currentQuestionIndex === 0}
                    className="border-purple-200 text-purple-700 hover:bg-purple-50"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  <Button
                    onClick={() =>
                      setCurrentQuestionIndex(Math.min(examReview.questions.length - 1, currentQuestionIndex + 1))
                    }
                    disabled={currentQuestionIndex === examReview.questions.length - 1}
                    className="bg-teal-500 hover:bg-teal-600"
                  >
                    Next
                    <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
