import { type NextRequest, NextResponse } from "next/server"

// Mock database functions - replace with actual database calls
const getExams = async () => {
  // This would be replaced with actual database query
  return [
    {
      id: "660e8400-e29b-41d4-a716-446655440001",
      title: "Midterm Programming Exam",
      description: "Comprehensive exam covering programming fundamentals, data structures, and algorithms",
      duration_minutes: 120,
      start_date: "2024-02-15",
      start_time: "09:00:00",
      end_date: "2024-02-15",
      end_time: "11:00:00",
      visibility: "all",
      allow_review: true,
      show_results: true,
      is_active: true,
      created_at: "2024-02-10T10:00:00Z",
    },
  ]
}

const createExam = async (examData: any) => {
  // This would be replaced with actual database insert
  console.log("Creating exam:", examData)
  return {
    id: "new-exam-id",
    ...examData,
    created_at: new Date().toISOString(),
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")
    const role = searchParams.get("role")

    if (!userId || !role) {
      return NextResponse.json({ error: "Missing userId or role" }, { status: 400 })
    }

    const exams = await getExams()

    // Filter exams based on user role and visibility
    let filteredExams = exams
    if (role === "student") {
      // For students, only show active exams they have access to
      filteredExams = exams.filter(
        (exam) =>
          exam.is_active &&
          (exam.visibility === "all" ||
            // Would check exam_visibility table for selected students
            true),
      )
    }

    return NextResponse.json({ exams: filteredExams })
  } catch (error) {
    console.error("Error fetching exams:", error)
    return NextResponse.json({ error: "Failed to fetch exams" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const examData = await request.json()

    // Validate required fields
    const requiredFields = [
      "title",
      "description",
      "duration_minutes",
      "start_date",
      "start_time",
      "end_date",
      "end_time",
    ]
    for (const field of requiredFields) {
      if (!examData[field]) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    const newExam = await createExam(examData)
    return NextResponse.json({ exam: newExam }, { status: 201 })
  } catch (error) {
    console.error("Error creating exam:", error)
    return NextResponse.json({ error: "Failed to create exam" }, { status: 500 })
  }
}
