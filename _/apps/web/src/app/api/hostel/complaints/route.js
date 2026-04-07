import sql from "@/app/api/utils/sql";

// GET - List complaints (students see their own, employees see all)
export async function GET(request) {
  try {
    const url = new URL(request.url);
    const userId = url.searchParams.get("userId");
    const role = url.searchParams.get("role");
    const status = url.searchParams.get("status");

    if (!userId || !role) {
      return Response.json(
        { error: "User ID and role are required" },
        { status: 400 },
      );
    }

    let complaints;

    if (role === "student") {
      // Students see only their complaints
      if (status) {
        complaints = await sql`
          SELECT c.*, h.name as student_name, h.room_number
          FROM complaints c
          JOIN hostel_users h ON c.student_id = h.id
          WHERE c.student_id = ${userId} AND c.status = ${status}
          ORDER BY c.created_at DESC
        `;
      } else {
        complaints = await sql`
          SELECT c.*, h.name as student_name, h.room_number
          FROM complaints c
          JOIN hostel_users h ON c.student_id = h.id
          WHERE c.student_id = ${userId}
          ORDER BY c.created_at DESC
        `;
      }
    } else if (role === "employee") {
      // Employees see all complaints
      if (status) {
        complaints = await sql`
          SELECT c.*, h.name as student_name, h.room_number, h.identifier as roll_no
          FROM complaints c
          JOIN hostel_users h ON c.student_id = h.id
          WHERE c.status = ${status}
          ORDER BY c.created_at DESC
        `;
      } else {
        complaints = await sql`
          SELECT c.*, h.name as student_name, h.room_number, h.identifier as roll_no
          FROM complaints c
          JOIN hostel_users h ON c.student_id = h.id
          ORDER BY c.created_at DESC
        `;
      }
    }

    return Response.json({ complaints });
  } catch (error) {
    console.error("Error fetching complaints:", error);
    return Response.json(
      { error: "Failed to fetch complaints" },
      { status: 500 },
    );
  }
}

// POST - Create new complaint
export async function POST(request) {
  try {
    const body = await request.json();
    const { studentId, category, description, urgency } = body;

    if (!studentId || !category || !description) {
      return Response.json(
        { error: "Student ID, category, and description are required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO complaints (student_id, category, description, urgency)
      VALUES (${studentId}, ${category}, ${description}, ${urgency || "medium"})
      RETURNING *
    `;

    return Response.json(
      { success: true, complaint: result[0] },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating complaint:", error);
    return Response.json(
      { error: "Failed to create complaint" },
      { status: 500 },
    );
  }
}
