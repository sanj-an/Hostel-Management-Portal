import sql from "@/app/api/utils/sql";

// GET - List room change requests
export async function GET(request) {
  try {
    const url = new URL(request.url);
    const userId = url.searchParams.get("userId");
    const role = url.searchParams.get("role");

    if (!userId || !role) {
      return Response.json(
        { error: "User ID and role are required" },
        { status: 400 },
      );
    }

    let requests;

    if (role === "student") {
      requests = await sql`
        SELECT * FROM room_change_requests
        WHERE student_id = ${userId}
        ORDER BY created_at DESC
      `;
    } else {
      requests = await sql`
        SELECT r.*, h.name as student_name, h.identifier as roll_no
        FROM room_change_requests r
        JOIN hostel_users h ON r.student_id = h.id
        ORDER BY r.created_at DESC
      `;
    }

    return Response.json({ requests });
  } catch (error) {
    console.error("Error fetching room change requests:", error);
    return Response.json(
      { error: "Failed to fetch room change requests" },
      { status: 500 },
    );
  }
}

// POST - Create room change request
export async function POST(request) {
  try {
    const body = await request.json();
    const { studentId, currentRoom, preferredRoom, reason } = body;

    if (!studentId || !currentRoom || !preferredRoom) {
      return Response.json(
        { error: "Student ID, current room, and preferred room are required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO room_change_requests (student_id, current_room, preferred_room, reason)
      VALUES (${studentId}, ${currentRoom}, ${preferredRoom}, ${reason || null})
      RETURNING *
    `;

    return Response.json(
      { success: true, request: result[0] },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating room change request:", error);
    return Response.json(
      { error: "Failed to create room change request" },
      { status: 500 },
    );
  }
}
