import { type NextRequest, NextResponse } from "next/server"

// Mock database functions - replace with actual database calls
const createSubmission = async (submissionData: any) => {
  // This would be replaced with actual database insert
  console.log("Creating submission:", submissionData)

  // Auto-grade MCQ and true/false questions
  let autoGradedScore = 0
  const gradedAnswers = submissionData.answers.map((answer: any) => {
    // This would fetch the correct answer from the questions table
    const isAutoGradable = answer.question_type === "mcq" || answer.question_type === "true-false"
    let isCorrect = false
    let earnedPoints = 0

    if (isAutoGradable) {
      // Mock auto-grading logic
      isCorrect = answer.answer === answer.correct_answer
      earnedPoints = isCorrect ? answer.points : 0
      autoGradedScore += earnedPoints
    }

    return {
      ...answer,
      is_correct: isAutoGradable ? isCorrect : null,
      earned_points: earnedPoints,
    }
  })

  return {
    id: "new-submission-id",
    exam_id: submissionData.exam_id,
    student_id: submissionData.student_id,
    submitted_at: new Date().toISOString(),
    time_taken_minutes: submissionData.time_taken_minutes,
    status: "submitted",
    auto_graded_score: autoGradedScore,
    manual_graded_score: 0,
    total_score: autoGradedScore,
    max_score: submissionData.max_score,
    answers: gradedAnswers,
  }
}

const getSubmissions = async (examId?: string, studentId?: string) => {
  // This would be replaced with actual database query
  return [
    {
      id: "880e8400-e29b-41d4-a716-446655440001",
      exam_id: "660e8400-e29b-41d4-a716-446655440001",
      student_id: "550e8400-e29b-41d4-a716-446655440002",
      student_name: "Ahmed Hassan",
      exam_title: "Midterm Programming Exam",
      submitted_at: "2024-02-15T11:30:00Z",
      time_taken_minutes: 115,
      status: "graded",
      auto_graded_score: 13,
      manual_graded_score: 20,
      total_score: 33,
      max_score: 38,
      instructor_feedback: "Good understanding of data structures. Recursive implementation is correct.",
    },
  ]
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const examId = searchParams.get("examId")
    const studentId = searchParams.get("studentId")
    const role = searchParams.get("role")

    if (!role) {
      return NextResponse.json({ error: "Missing role parameter" }, { status: 400 })
    }

    const submissions = await getSubmissions(examId || undefined, studentId || undefined)

    // Filter submissions based on role
    let filteredSubmissions = submissions
    if (role === "student" && studentId) {
      filteredSubmissions = submissions.filter((sub) => sub.student_id === studentId)
    }

    return NextResponse.json({ submissions: filteredSubmissions })
  } catch (error) {
    console.error("Error fetching submissions:", error)
    return NextResponse.json({ error: "Failed to fetch submissions" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const submissionData = await request.json()

    // Validate required fields
    const requiredFields = ["exam_id", "student_id", "answers", "max_score"]
    for (const field of requiredFields) {
      if (!submissionData[field]) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    // Check if submission already exists
    const existingSubmissions = await getSubmissions(submissionData.exam_id, submissionData.student_id)
    if (existingSubmissions.length > 0) {
      return NextResponse.json({ error: "Submission already exists for this exam" }, { status: 409 })
    }

    const newSubmission = await createSubmission(submissionData)
    return NextResponse.json({ submission: newSubmission }, { status: 201 })
  } catch (error) {
    console.error("Error creating submission:", error)
    return NextResponse.json({ error: "Failed to create submission" }, { status: 500 })
  }
}
