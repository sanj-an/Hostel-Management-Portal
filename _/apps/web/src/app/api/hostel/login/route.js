import sql from "@/app/api/utils/sql";
import { verify } from "argon2";

export async function POST(request) {
  try {
    const body = await request.json();
    const { role, identifier, password } = body;

    // Validate required fields
    if (!role || !identifier || !password) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Find user by role and identifier
    const users = await sql`
      SELECT id, role, identifier, password_hash, name, email, phone, room_number
      FROM hostel_users
      WHERE role = ${role} AND identifier = ${identifier}
    `;

    if (users.length === 0) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const user = users[0];

    // Verify password
    const isValidPassword = await verify(user.password_hash, password);

    if (!isValidPassword) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Remove password_hash from response
    const { password_hash, ...userWithoutPassword } = user;

    return Response.json({
      success: true,
      message: "Login successful",
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Login error:", error);
    return Response.json(
      { error: "An error occurred during login" },
      { status: 500 },
    );
  }
}
