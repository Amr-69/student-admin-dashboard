"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Clock, CheckCircle, AlertCircle, ArrowLeft, ArrowRight } from "lucide-react"

interface Question {
  id: string
  type: "mcq" | "open-ended" | "true-false"
  question: string
  options?: string[]
  points: number
}

interface Exam {
  id: string
  title: string
  description: string
  duration: number
  questions: Question[]
  timeRemaining?: number
}

interface Answer {
  questionId: string
  answer: string | number
}

// Mock exam data
const mockExams: Record<string, Exam> = {
  "1": {
    id: "1",
    title: "Midterm Theoretical",
    description: "Comprehensive exam covering programming fundamentals, data structures, and algorithms",
    duration: 120,
    questions: [
      {
        id: "q1",
        type: "mcq",
        question: "What is the time complexity of binary search in a sorted array?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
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
        points: 3,
      },
      {
        id: "q4",
        type: "mcq",
        question: "Which sorting algorithm has the best average-case time complexity?",
        options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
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
  },
  "2": {
    id: "2",
    title: "Lab Practical Assessment",
    description: "Hands-on coding assessment focusing on problem-solving and implementation skills",
    duration: 180,
    questions: [
      {
        id: "q1",
        type: "open-ended",
        question: "Implement a function that finds the maximum element in an array without using built-in functions.",
        points: 20,
      },
      {
        id: "q2",
        type: "mcq",
        question: "Which data structure is best for implementing a browser's back button functionality?",
        options: ["Queue", "Stack", "Array", "Linked List"],
        points: 10,
      },
    ],
  },
}

export default function ExamPage() {
  const params = useParams()
  const router = useRouter()
  const examId = params.examId as string

  const [exam, setExam] = useState<Exam | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showSubmitDialog, setShowSubmitDialog] = useState(false)

  useEffect(() => {
    // Load exam data
    const examData = mockExams[examId]
    if (examData) {
      setExam(examData)
      setTimeRemaining(examData.duration * 60) // Convert minutes to seconds
    }
  }, [examId])

  useEffect(() => {
    // Timer countdown
    if (timeRemaining > 0 && !isSubmitted) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (timeRemaining === 0 && !isSubmitted) {
      // Auto-submit when time runs out
      handleSubmit()
    }
  }, [timeRemaining, isSubmitted])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswerChange = (questionId: string, answer: string | number) => {
    setAnswers((prev) => {
      const existing = prev.find((a) => a.questionId === questionId)
      if (existing) {
        return prev.map((a) => (a.questionId === questionId ? { ...a, answer } : a))
      }
      return [...prev, { questionId, answer }]
    })
  }

  const getAnswer = (questionId: string) => {
    return answers.find((a) => a.questionId === questionId)?.answer
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
    setShowSubmitDialog(false)
    // Here you would typically send answers to the server
    console.log("Submitted answers:", answers)
  }

  const getAnsweredCount = () => {
    return answers.length
  }

  const getProgressPercentage = () => {
    if (!exam) return 0
    return (getAnsweredCount() / exam.questions.length) * 100
  }

  if (!exam) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Exam Not Found</h1>
          <p className="text-gray-600 mb-4">The exam you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => router.push("/dashboard/student")} className="bg-teal-500 hover:bg-teal-600">
            Back to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CheckCircle className="w-16 h-16 text-teal-500 mx-auto mb-4" />
            <CardTitle className="text-2xl text-teal-700">Exam Submitted!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600">Your answers have been submitted successfully.</p>
            <div className="bg-purple-50 p-4 rounded-lg">
              <p className="text-sm text-purple-700">
                <strong>Questions Answered:</strong> {getAnsweredCount()} of {exam.questions.length}
              </p>
              <p className="text-sm text-purple-700">
                <strong>Time Used:</strong> {formatTime(exam.duration * 60 - timeRemaining)}
              </p>
            </div>
            <Button onClick={() => router.push("/dashboard/student")} className="w-full bg-teal-500 hover:bg-teal-600">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQuestion = exam.questions[currentQuestionIndex]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-teal-700">{exam.title}</h1>
            <p className="text-gray-600">{exam.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="flex items-center gap-2 text-lg font-mono">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className={timeRemaining < 300 ? "text-red-600" : "text-purple-700"}>
                  {formatTime(timeRemaining)}
                </span>
              </div>
              <p className="text-sm text-gray-500">Time Remaining</p>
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
                  <Progress value={getProgressPercentage()} className="h-2" />
                  <p className="text-sm text-gray-600">
                    {getAnsweredCount()} of {exam.questions.length} answered
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
                  {exam.questions.map((_, index) => {
                    const isAnswered = answers.some((a) => a.questionId === exam.questions[index].id)
                    const isCurrent = index === currentQuestionIndex
                    return (
                      <Button
                        key={index}
                        size="sm"
                        variant={isCurrent ? "default" : "outline"}
                        className={`
                          ${isCurrent ? "bg-teal-500 hover:bg-teal-600" : ""}
                          ${isAnswered && !isCurrent ? "border-purple-300 bg-purple-50 text-purple-700" : ""}
                        `}
                        onClick={() => setCurrentQuestionIndex(index)}
                      >
                        {index + 1}
                      </Button>
                    )
                  })}
                </div>
                <div className="mt-4 pt-4 border-t">
                  <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
                    <AlertDialogTrigger asChild>
                      <Button className="w-full bg-purple-500 hover:bg-purple-600">Submit Exam</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Submit Exam?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to submit your exam? You have answered {getAnsweredCount()} out of{" "}
                          {exam.questions.length} questions. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleSubmit} className="bg-purple-500 hover:bg-purple-600">
                          Submit
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Question Area */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl text-purple-700">
                      Question {currentQuestionIndex + 1} of {exam.questions.length}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="border-teal-200 text-teal-700">
                        {currentQuestion.type.toUpperCase()}
                      </Badge>
                      <Badge variant="secondary">
                        {currentQuestion.points} {currentQuestion.points === 1 ? "point" : "points"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="prose max-w-none">
                  <p className="text-lg text-gray-800 leading-relaxed">{currentQuestion.question}</p>
                </div>

                {/* MCQ Questions */}
                {currentQuestion.type === "mcq" && currentQuestion.options && (
                  <RadioGroup
                    value={getAnswer(currentQuestion.id)?.toString()}
                    onValueChange={(value) => handleAnswerChange(currentQuestion.id, Number.parseInt(value))}
                  >
                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50">
                          <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                          <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                )}

                {/* True/False Questions */}
                {currentQuestion.type === "true-false" && (
                  <RadioGroup
                    value={getAnswer(currentQuestion.id)?.toString()}
                    onValueChange={(value) => handleAnswerChange(currentQuestion.id, value)}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50">
                        <RadioGroupItem value="true" id="true" />
                        <Label htmlFor="true" className="flex-1 cursor-pointer text-base">
                          True
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-3 rounded-lg border hover:bg-gray-50">
                        <RadioGroupItem value="false" id="false" />
                        <Label htmlFor="false" className="flex-1 cursor-pointer text-base">
                          False
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                )}

                {/* Open-ended Questions */}
                {currentQuestion.type === "open-ended" && (
                  <div className="space-y-2">
                    <Label htmlFor="answer" className="text-base font-medium">
                      Your Answer:
                    </Label>
                    <Textarea
                      id="answer"
                      placeholder="Type your answer here..."
                      value={getAnswer(currentQuestion.id)?.toString() || ""}
                      onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                      className="min-h-[150px] text-base"
                    />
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
                      setCurrentQuestionIndex(Math.min(exam.questions.length - 1, currentQuestionIndex + 1))
                    }
                    disabled={currentQuestionIndex === exam.questions.length - 1}
                    className="bg-teal-500 hover:bg-teal-600"
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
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
