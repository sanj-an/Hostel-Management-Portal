import sql from "@/app/api/utils/sql";
import { hash } from "argon2";

export async function POST(request) {
  try {
    const body = await request.json();
    const { role, identifier, name, email, phone, roomNumber, password } = body;

    // Validate required fields
    if (!role || !identifier || !name || !password) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    if (role === "student" && !roomNumber) {
      return Response.json(
        { error: "Room number is required for students" },
        { status: 400 },
      );
    }

    // Check if identifier already exists
    const existing = await sql`
      SELECT id FROM hostel_users WHERE identifier = ${identifier}
    `;

    if (existing.length > 0) {
      return Response.json(
        { error: "This roll number/employee ID is already registered" },
        { status: 409 },
      );
    }

    // Hash password
    const passwordHash = await hash(password);

    // Insert new user
    const result = await sql`
      INSERT INTO hostel_users (role, identifier, password_hash, name, email, phone, room_number)
      VALUES (${role}, ${identifier}, ${passwordHash}, ${name}, ${email || null}, ${phone || null}, ${roomNumber || null})
      RETURNING id, role, identifier, name, email, phone, room_number, created_at
    `;

    return Response.json(
      {
        success: true,
        message: "Registration successful",
        user: result[0],
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration error:", error);
    return Response.json(
      { error: "An error occurred during registration" },
      { status: 500 },
    );
  }
}
