"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Trash2, Users, Clock, Calendar, Eye, BookOpen, GraduationCap, CheckCircle, Edit } from "lucide-react"
import StudentSelector from "@/components/student-selector"

interface Question {
  id: string
  type: "mcq" | "open-ended" | "true-false"
  question: string
  options?: string[]
  correctAnswer?: string | number
  points: number
}

interface Exam {
  id: string
  title: string
  description: string
  duration: number
  startDate: string
  startTime: string
  endDate: string
  endTime: string
  visibility: "all" | "selected"
  selectedStudents: string[]
  allowReview: boolean
  showResults: boolean
  isActive: boolean
  questions: Question[]
}

interface StudentSubmission {
  id: string
  studentId: string
  studentName: string
  examId: string
  examTitle: string
  submittedAt: string
  answers: { questionId: string; answer: string | number }[]
  autoGradedScore?: number
  manualGradedScore?: number
  totalScore?: number
  maxScore: number
  status: "submitted" | "graded" | "reviewing"
  feedback?: string
}

// Mock student submissions data
const mockSubmissions: StudentSubmission[] = [
  {
    id: "sub1",
    studentId: "st1",
    studentName: "Ahmed Hassan",
    examId: "1",
    examTitle: "Midterm Programming Exam",
    submittedAt: "2024-02-15T11:30:00Z",
    answers: [
      { questionId: "q1", answer: 1 }, // Correct: O(log n)
      { questionId: "q2", answer: "Stack follows LIFO principle while Queue follows FIFO..." },
      { questionId: "q3", answer: "false" }, // Correct: Java doesn't support multiple inheritance
      { questionId: "q4", answer: 2 }, // Correct: Merge Sort
      { questionId: "q5", answer: "function factorial(n) { if (n <= 1) return 1; return n * factorial(n-1); }" },
    ],
    autoGradedScore: 13, // q1(5) + q3(3) + q4(5) = 13
    manualGradedScore: 20, // q2(8) + q5(12) = 20
    totalScore: 33,
    maxScore: 38,
    status: "graded",
    feedback: "Good understanding of data structures. Recursive implementation is correct.",
  },
  {
    id: "sub2",
    studentId: "st2",
    studentName: "Fatima Al-Zahra",
    examId: "1",
    examTitle: "Midterm Programming Exam",
    submittedAt: "2024-02-15T11:45:00Z",
    answers: [
      { questionId: "q1", answer: 0 }, // Incorrect: O(n)
      { questionId: "q2", answer: "Both are data structures used for storing elements..." },
      { questionId: "q3", answer: "true" }, // Incorrect
      { questionId: "q4", answer: 2 }, // Correct: Merge Sort
      {
        questionId: "q5",
        answer: "function factorial(n) { let result = 1; for(let i = 1; i <= n; i++) result *= i; return result; }",
      },
    ],
    autoGradedScore: 5, // q4(5) only
    maxScore: 38,
    status: "reviewing",
  },
  {
    id: "sub3",
    studentId: "st3",
    studentName: "Omar Khaled",
    examId: "2",
    examTitle: "Lab Practical Assessment",
    submittedAt: "2024-02-20T16:30:00Z",
    answers: [
      {
        questionId: "q1",
        answer:
          "function findMax(arr) { let max = arr[0]; for(let i = 1; i < arr.length; i++) { if(arr[i] > max) max = arr[i]; } return max; }",
      },
      { questionId: "q2", answer: 1 }, // Correct: Stack
    ],
    autoGradedScore: 10, // q2(10)
    maxScore: 30,
    status: "reviewing",
  },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [currentExam, setCurrentExam] = useState<Exam>({
    id: "",
    title: "",
    description: "",
    duration: 60,
    startDate: "",
    startTime: "",
    endDate: "",
    endTime: "",
    visibility: "all",
    selectedStudents: [],
    allowReview: false,
    showResults: true,
    isActive: false,
    questions: [],
  })

  const [exams, setExams] = useState<Exam[]>([
    {
      id: "1",
      title: "Midterm Programming Exam",
      description: "Comprehensive exam covering loops, functions, and data structures",
      duration: 120,
      startDate: "2024-02-15",
      startTime: "09:00",
      endDate: "2024-02-15",
      endTime: "11:00",
      visibility: "all",
      selectedStudents: [],
      allowReview: true,
      showResults: true,
      isActive: true,
      questions: [],
    },
    {
      id: "2",
      title: "Algorithm Quiz",
      description: "Quick assessment on sorting algorithms",
      duration: 45,
      startDate: "2024-02-20",
      startTime: "14:00",
      endDate: "2024-02-20",
      endTime: "14:45",
      visibility: "selected",
      selectedStudents: ["student1", "student2"],
      allowReview: false,
      showResults: true,
      isActive: false,
      questions: [],
    },
  ])

  const [selectedSubmission, setSelectedSubmission] = useState<StudentSubmission | null>(null)
  const [manualGrades, setManualGrades] = useState<Record<string, { score: number; feedback: string }>>({})

  const addQuestion = (type: Question["type"]) => {
    const newQuestion: Question = {
      id: Date.now().toString(),
      type,
      question: "",
      points: 1,
      ...(type === "mcq" && { options: ["", "", "", ""], correctAnswer: 0 }),
      ...(type === "true-false" && { correctAnswer: "true" }),
    }
    setCurrentExam((prev) => ({
      ...prev,
      questions: [...prev.questions, newQuestion],
    }))
  }

  const updateQuestion = (questionId: string, updates: Partial<Question>) => {
    setCurrentExam((prev) => ({
      ...prev,
      questions: prev.questions.map((q) => (q.id === questionId ? { ...q, ...updates } : q)),
    }))
  }

  const removeQuestion = (questionId: string) => {
    setCurrentExam((prev) => ({
      ...prev,
      questions: prev.questions.filter((q) => q.id !== questionId),
    }))
  }

  const saveExam = () => {
    if (currentExam.id) {
      setExams((prev) => prev.map((exam) => (exam.id === currentExam.id ? currentExam : exam)))
    } else {
      const newExam = { ...currentExam, id: Date.now().toString() }
      setExams((prev) => [...prev, newExam])
    }
    setCurrentExam({
      id: "",
      title: "",
      description: "",
      duration: 60,
      startDate: "",
      startTime: "",
      endDate: "",
      endTime: "",
      visibility: "all",
      selectedStudents: [],
      allowReview: false,
      showResults: true,
      isActive: false,
      questions: [],
    })
    setActiveTab("overview")
  }

  const toggleExamStatus = (examId: string) => {
    setExams((prev) => prev.map((exam) => (exam.id === examId ? { ...exam, isActive: !exam.isActive } : exam)))
  }

  const updateManualGrade = (submissionId: string, questionId: string, score: number, feedback: string) => {
    setManualGrades((prev) => ({
      ...prev,
      [`${submissionId}-${questionId}`]: { score, feedback },
    }))
  }

  const getSubmissionsByExam = (examId: string) => {
    return mockSubmissions.filter((sub) => sub.examId === examId)
  }

  const getGradeStatistics = () => {
    const gradedSubmissions = mockSubmissions.filter((sub) => sub.totalScore !== undefined)
    if (gradedSubmissions.length === 0) return { average: 0, highest: 0, lowest: 0, totalSubmissions: 0 }

    const scores = gradedSubmissions.map((sub) => (sub.totalScore! / sub.maxScore) * 100)
    return {
      average: scores.reduce((a, b) => a + b, 0) / scores.length,
      highest: Math.max(...scores),
      lowest: Math.min(...scores),
      totalSubmissions: mockSubmissions.length,
    }
  }

  const stats = getGradeStatistics()

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-teal-600 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage exams, questions, and student assessments</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Exam Overview
            </TabsTrigger>
            <TabsTrigger value="create" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Exam
            </TabsTrigger>
            <TabsTrigger value="grades" className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Grade Management
            </TabsTrigger>
          </TabsList>

          {/* Exam Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {exams.map((exam) => (
                <Card key={exam.id} className="border-l-4 border-l-teal-500">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg text-purple-700">{exam.title}</CardTitle>
                        <CardDescription className="mt-1">{exam.description}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={exam.isActive ? "default" : "secondary"}
                          className={exam.isActive ? "bg-teal-500" : ""}
                        >
                          {exam.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-teal-600" />
                        <span>{exam.duration} min</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-teal-600" />
                        <span>{exam.startDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-teal-600" />
                        <span>
                          {exam.visibility === "all" ? "All Students" : `${exam.selectedStudents.length} Selected`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Eye className="w-4 h-4 text-teal-600" />
                        <span>{exam.allowReview ? "Review Allowed" : "No Review"}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setCurrentExam(exam)
                          setActiveTab("create")
                        }}
                        className="border-purple-200 text-purple-700 hover:bg-purple-50"
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant={exam.isActive ? "destructive" : "default"}
                        onClick={() => toggleExamStatus(exam.id)}
                        className={!exam.isActive ? "bg-teal-500 hover:bg-teal-600" : ""}
                      >
                        {exam.isActive ? "Disable" : "Enable"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Create Exam Tab */}
          <TabsContent value="create" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-teal-600">{currentExam.id ? "Edit Exam" : "Create New Exam"}</CardTitle>
                <CardDescription>Set up exam details, questions, and accessibility options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Information */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="title">Exam Title</Label>
                    <Input
                      id="title"
                      value={currentExam.title}
                      onChange={(e) => setCurrentExam((prev) => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter exam title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={currentExam.duration}
                      onChange={(e) =>
                        setCurrentExam((prev) => ({ ...prev, duration: Number.parseInt(e.target.value) }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={currentExam.description}
                    onChange={(e) => setCurrentExam((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter exam description"
                  />
                </div>

                {/* Scheduling */}
                <div className="grid gap-4 md:grid-cols-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={currentExam.startDate}
                      onChange={(e) => setCurrentExam((prev) => ({ ...prev, startDate: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Time</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={currentExam.startTime}
                      onChange={(e) => setCurrentExam((prev) => ({ ...prev, startTime: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={currentExam.endDate}
                      onChange={(e) => setCurrentExam((prev) => ({ ...prev, endDate: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Time</Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={currentExam.endTime}
                      onChange={(e) => setCurrentExam((prev) => ({ ...prev, endTime: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Settings */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-purple-700">Exam Settings</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="visibility">Student Visibility</Label>
                      <Select
                        value={currentExam.visibility}
                        onValueChange={(value: "all" | "selected") =>
                          setCurrentExam((prev) => ({ ...prev, visibility: value }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Students</SelectItem>
                          <SelectItem value="selected">Selected Students</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="allowReview">Allow Review</Label>
                        <Switch
                          id="allowReview"
                          checked={currentExam.allowReview}
                          onCheckedChange={(checked) => setCurrentExam((prev) => ({ ...prev, allowReview: checked }))}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="showResults">Show Results</Label>
                        <Switch
                          id="showResults"
                          checked={currentExam.showResults}
                          onCheckedChange={(checked) => setCurrentExam((prev) => ({ ...prev, showResults: checked }))}
                        />
                      </div>
                    </div>
                  </div>

                  {currentExam.visibility === "selected" && (
                    <StudentSelector
                      selectedStudents={currentExam.selectedStudents}
                      onSelectionChange={(studentIds) =>
                        setCurrentExam((prev) => ({ ...prev, selectedStudents: studentIds }))
                      }
                    />
                  )}
                </div>

                {/* Questions Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-purple-700">Questions</h3>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => addQuestion("mcq")} className="bg-teal-500 hover:bg-teal-600">
                        <Plus className="w-4 h-4 mr-1" />
                        MCQ
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => addQuestion("open-ended")}
                        className="bg-purple-500 hover:bg-purple-600"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Open-ended
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => addQuestion("true-false")}
                        className="bg-gray-500 hover:bg-gray-600"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        True/False
                      </Button>
                    </div>
                  </div>

                  {currentExam.questions.map((question, index) => (
                    <Card key={question.id} className="border-l-4 border-l-purple-300">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="border-teal-200 text-teal-700">
                              Question {index + 1}
                            </Badge>
                            <Badge variant="secondary">{question.type.toUpperCase()}</Badge>
                          </div>
                          <Button size="sm" variant="destructive" onClick={() => removeQuestion(question.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-4">
                          <div className="md:col-span-3 space-y-2">
                            <Label>Question Text</Label>
                            <Textarea
                              value={question.question}
                              onChange={(e) => updateQuestion(question.id, { question: e.target.value })}
                              placeholder="Enter your question"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Points</Label>
                            <Input
                              type="number"
                              value={question.points}
                              onChange={(e) => updateQuestion(question.id, { points: Number.parseInt(e.target.value) })}
                              min="1"
                            />
                          </div>
                        </div>

                        {question.type === "mcq" && (
                          <div className="space-y-3">
                            <Label>Answer Options</Label>
                            {question.options?.map((option, optionIndex) => (
                              <div key={optionIndex} className="flex items-center gap-2">
                                <Input
                                  value={option}
                                  onChange={(e) => {
                                    const newOptions = [...(question.options || [])]
                                    newOptions[optionIndex] = e.target.value
                                    updateQuestion(question.id, { options: newOptions })
                                  }}
                                  placeholder={`Option ${optionIndex + 1}`}
                                />
                                <Button
                                  size="sm"
                                  variant={question.correctAnswer === optionIndex ? "default" : "outline"}
                                  onClick={() => updateQuestion(question.id, { correctAnswer: optionIndex })}
                                  className={
                                    question.correctAnswer === optionIndex ? "bg-teal-500 hover:bg-teal-600" : ""
                                  }
                                >
                                  {question.correctAnswer === optionIndex ? "Correct" : "Mark Correct"}
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}

                        {question.type === "true-false" && (
                          <div className="space-y-2">
                            <Label>Correct Answer</Label>
                            <Select
                              value={question.correctAnswer as string}
                              onValueChange={(value) => updateQuestion(question.id, { correctAnswer: value })}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="true">True</SelectItem>
                                <SelectItem value="false">False</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <Button onClick={saveExam} className="bg-teal-500 hover:bg-teal-600">
                    {currentExam.id ? "Update Exam" : "Create Exam"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setCurrentExam({
                        id: "",
                        title: "",
                        description: "",
                        duration: 60,
                        startDate: "",
                        startTime: "",
                        endDate: "",
                        endTime: "",
                        visibility: "all",
                        selectedStudents: [],
                        allowReview: false,
                        showResults: true,
                        isActive: false,
                        questions: [],
                      })
                      setActiveTab("overview")
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Grade Management Tab */}
          <TabsContent value="grades" className="space-y-6">
            {/* Grade Statistics */}
            <div className="grid gap-6 md:grid-cols-4">
              <Card className="border-l-4 border-l-teal-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-purple-700">Total Submissions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-teal-700">{stats.totalSubmissions}</div>
                  <p className="text-xs text-gray-600">Across all exams</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-purple-700">Average Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-teal-700">{stats.average.toFixed(1)}%</div>
                  <p className="text-xs text-gray-600">Class performance</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-purple-700">Highest Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-teal-700">{stats.highest.toFixed(1)}%</div>
                  <p className="text-xs text-gray-600">Best performance</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-purple-700">Lowest Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-teal-700">{stats.lowest.toFixed(1)}%</div>
                  <p className="text-xs text-gray-600">Needs attention</p>
                </CardContent>
              </Card>
            </div>

            {/* Submissions by Exam */}
            <div className="space-y-6">
              {exams.map((exam) => {
                const submissions = getSubmissionsByExam(exam.id)
                if (submissions.length === 0) return null

                return (
                  <Card key={exam.id}>
                    <CardHeader>
                      <CardTitle className="text-xl text-teal-600">{exam.title}</CardTitle>
                      <CardDescription>
                        {submissions.length} submission{submissions.length !== 1 ? "s" : ""} •
                        {submissions.filter((s) => s.status === "graded").length} graded •
                        {submissions.filter((s) => s.status === "reviewing").length} pending review
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Submitted</TableHead>
                            <TableHead>Auto Score</TableHead>
                            <TableHead>Manual Score</TableHead>
                            <TableHead>Total Score</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {submissions.map((submission) => (
                            <TableRow key={submission.id}>
                              <TableCell className="font-medium">{submission.studentName}</TableCell>
                              <TableCell>{new Date(submission.submittedAt).toLocaleDateString()}</TableCell>
                              <TableCell>
                                {submission.autoGradedScore !== undefined ? (
                                  <span className="text-teal-600">{submission.autoGradedScore}</span>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </TableCell>
                              <TableCell>
                                {submission.manualGradedScore !== undefined ? (
                                  <span className="text-purple-600">{submission.manualGradedScore}</span>
                                ) : (
                                  <span className="text-gray-400">Pending</span>
                                )}
                              </TableCell>
                              <TableCell>
                                {submission.totalScore !== undefined ? (
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold">
                                      {submission.totalScore}/{submission.maxScore}
                                    </span>
                                    <Badge variant="outline" className="text-xs">
                                      {((submission.totalScore / submission.maxScore) * 100).toFixed(1)}%
                                    </Badge>
                                  </div>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant={
                                    submission.status === "graded"
                                      ? "default"
                                      : submission.status === "reviewing"
                                        ? "secondary"
                                        : "outline"
                                  }
                                  className={
                                    submission.status === "graded"
                                      ? "bg-teal-500"
                                      : submission.status === "reviewing"
                                        ? "bg-purple-500"
                                        : ""
                                  }
                                >
                                  {submission.status === "graded" && <CheckCircle className="w-3 h-3 mr-1" />}
                                  {submission.status === "reviewing" && <Clock className="w-3 h-3 mr-1" />}
                                  {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => setSelectedSubmission(submission)}
                                      className="border-purple-200 text-purple-700 hover:bg-purple-50"
                                    >
                                      <Edit className="w-4 h-4 mr-1" />
                                      Review
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                                    <DialogHeader>
                                      <DialogTitle className="text-teal-600">
                                        Grade Submission: {submission.studentName}
                                      </DialogTitle>
                                      <DialogDescription>
                                        {submission.examTitle} • Submitted on{" "}
                                        {new Date(submission.submittedAt).toLocaleDateString()}
                                      </DialogDescription>
                                    </DialogHeader>

                                    {selectedSubmission && (
                                      <div className="space-y-6">
                                        {/* Get exam questions for this submission */}
                                        {(() => {
                                          const exam = exams.find((e) => e.id === selectedSubmission.examId)
                                          if (!exam) return null

                                          return exam.questions.map((question, index) => {
                                            const answer = selectedSubmission.answers.find(
                                              (a) => a.questionId === question.id,
                                            )
                                            const isAutoGraded =
                                              question.type === "mcq" || question.type === "true-false"

                                            return (
                                              <Card key={question.id} className="border-l-4 border-l-purple-300">
                                                <CardHeader className="pb-3">
                                                  <div className="flex items-center justify-between">
                                                    <CardTitle className="text-lg text-purple-700">
                                                      Question {index + 1}
                                                    </CardTitle>
                                                    <div className="flex items-center gap-2">
                                                      <Badge
                                                        variant="outline"
                                                        className="border-teal-200 text-teal-700"
                                                      >
                                                        {question.type.toUpperCase()}
                                                      </Badge>
                                                      <Badge variant="secondary">{question.points} pts</Badge>
                                                      {isAutoGraded && (
                                                        <Badge className="bg-teal-500">Auto-graded</Badge>
                                                      )}
                                                    </div>
                                                  </div>
                                                </CardHeader>
                                                <CardContent className="space-y-4">
                                                  <div>
                                                    <Label className="text-sm font-medium text-gray-700">
                                                      Question:
                                                    </Label>
                                                    <p className="text-gray-800 mt-1">{question.question}</p>
                                                  </div>

                                                  <div>
                                                    <Label className="text-sm font-medium text-gray-700">
                                                      Student Answer:
                                                    </Label>
                                                    <div className="mt-1 p-3 bg-gray-50 rounded-lg">
                                                      {question.type === "mcq" && question.options ? (
                                                        <p className="text-gray-800">
                                                          {question.options[answer?.answer as number] ||
                                                            "No answer provided"}
                                                        </p>
                                                      ) : (
                                                        <p className="text-gray-800">
                                                          {answer?.answer?.toString() || "No answer provided"}
                                                        </p>
                                                      )}
                                                    </div>
                                                  </div>

                                                  {!isAutoGraded && (
                                                    <div className="grid gap-4 md:grid-cols-2">
                                                      <div className="space-y-2">
                                                        <Label htmlFor={`score-${question.id}`}>Manual Score</Label>
                                                        <Input
                                                          id={`score-${question.id}`}
                                                          type="number"
                                                          min="0"
                                                          max={question.points}
                                                          placeholder={`Max: ${question.points}`}
                                                          className="border-purple-200"
                                                        />
                                                      </div>
                                                      <div className="space-y-2">
                                                        <Label htmlFor={`feedback-${question.id}`}>Feedback</Label>
                                                        <Textarea
                                                          id={`feedback-${question.id}`}
                                                          placeholder="Optional feedback for student"
                                                          className="border-purple-200"
                                                        />
                                                      </div>
                                                    </div>
                                                  )}

                                                  {isAutoGraded && (
                                                    <div className="flex items-center gap-2 text-sm">
                                                      {/* This would need correct answer logic */}
                                                      <CheckCircle className="w-4 h-4 text-teal-500" />
                                                      <span className="text-teal-700">
                                                        Auto-graded: {question.points} points
                                                      </span>
                                                    </div>
                                                  )}
                                                </CardContent>
                                              </Card>
                                            )
                                          })
                                        })()}

                                        <div className="flex gap-4 pt-4 border-t">
                                          <Button className="bg-teal-500 hover:bg-teal-600">Save Grades</Button>
                                          <Button
                                            variant="outline"
                                            className="border-purple-200 text-purple-700 bg-transparent"
                                          >
                                            Send Feedback
                                          </Button>
                                        </div>
                                      </div>
                                    )}
                                  </DialogContent>
                                </Dialog>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
