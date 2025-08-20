import { type NextRequest, NextResponse } from "next/server"

// Mock database functions - replace with actual database calls
const getUsers = async (role?: string) => {
  // This would be replaced with actual database query
  const allUsers = [
    {
      id: "550e8400-e29b-41d4-a716-446655440002",
      email: "ahmed.hassan@university.edu",
      name: "Ahmed Hassan",
      role: "student",
      student_id: "CS2021001",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440003",
      email: "fatima.alzahra@university.edu",
      name: "Fatima Al-Zahra",
      role: "student",
      student_id: "CS2021002",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440004",
      email: "omar.khaled@university.edu",
      name: "Omar Khaled",
      role: "student",
      student_id: "CS2021003",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440005",
      email: "layla.ibrahim@university.edu",
      name: "Layla Ibrahim",
      role: "student",
      student_id: "CS2021004",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440006",
      email: "yusuf.ali@university.edu",
      name: "Yusuf Ali",
      role: "student",
      student_id: "CS2021005",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440007",
      email: "nour.mahmoud@university.edu",
      name: "Nour Mahmoud",
      role: "student",
      student_id: "CS2021006",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440008",
      email: "karim.farouk@university.edu",
      name: "Karim Farouk",
      role: "student",
      student_id: "CS2021007",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440009",
      email: "maryam.saleh@university.edu",
      name: "Maryam Saleh",
      role: "student",
      student_id: "CS2021008",
    },
    {
      id: "550e8400-e29b-41d4-a716-446655440001",
      email: "instructor@university.edu",
      name: "Dr. Sarah Johnson",
      role: "instructor",
      student_id: null,
    },
  ]

  if (role) {
    return allUsers.filter((user) => user.role === role)
  }

  return allUsers
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const role = searchParams.get("role")
    const search = searchParams.get("search")

    let users = await getUsers(role || undefined)

    // Filter by search term if provided
    if (search) {
      const searchLower = search.toLowerCase()
      users = users.filter(
        (user) =>
          user.name.toLowerCase().includes(searchLower) ||
          user.email.toLowerCase().includes(searchLower) ||
          (user.student_id && user.student_id.toLowerCase().includes(searchLower)),
      )
    }

    return NextResponse.json({ users })
  } catch (error) {
    console.error("Error fetching users:", error)
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}
