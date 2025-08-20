import { type NextRequest, NextResponse } from "next/server"

// Mock database functions - replace with actual database calls
const updateSubmissionGrade = async (submissionId: string, gradeData: any) => {
  // This would be replaced with actual database update
  console.log("Updating submission grade:", submissionId, gradeData)

  const totalScore = (gradeData.auto_graded_score || 0) + (gradeData.manual_graded_score || 0)

  return {
    id: submissionId,
    status: "graded",
    manual_graded_score: gradeData.manual_graded_score,
    total_score: totalScore,
    instructor_feedback: gradeData.instructor_feedback,
    graded_at: new Date().toISOString(),
    graded_by: gradeData.graded_by,
  }
}

const updateAnswerGrades = async (submissionId: string, answerGrades: any[]) => {
  // This would be replaced with actual database updates
  console.log("Updating answer grades:", submissionId, answerGrades)

  return answerGrades.map((grade) => ({
    question_id: grade.question_id,
    earned_points: grade.earned_points,
    instructor_feedback: grade.instructor_feedback,
    updated_at: new Date().toISOString(),
  }))
}

export async function PUT(request: NextRequest, { params }: { params: { submissionId: string } }) {
  try {
    const { submissionId } = params
    const gradeData = await request.json()

    // Validate required fields
    if (!gradeData.graded_by) {
      return NextResponse.json({ error: "Missing graded_by field" }, { status: 400 })
    }

    // Update individual answer grades if provided
    if (gradeData.answer_grades && gradeData.answer_grades.length > 0) {
      await updateAnswerGrades(submissionId, gradeData.answer_grades)
    }

    // Update overall submission grade
    const updatedSubmission = await updateSubmissionGrade(submissionId, gradeData)

    return NextResponse.json({ submission: updatedSubmission })
  } catch (error) {
    console.error("Error updating submission grade:", error)
    return NextResponse.json({ error: "Failed to update submission grade" }, { status: 500 })
  }
}
