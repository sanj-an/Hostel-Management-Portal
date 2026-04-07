import sql from "@/app/api/utils/sql";

// PUT - Update complaint status (employee only)
export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { status, resolutionNotes, assignedTo } = body;

    const setClauses = [];
    const values = [];
    let paramIndex = 1;

    if (status) {
      setClauses.push(`status = $${paramIndex++}`);
      values.push(status);

      if (status === "resolved") {
        setClauses.push(`resolved_at = CURRENT_TIMESTAMP`);
      }
    }

    if (resolutionNotes !== undefined) {
      setClauses.push(`resolution_notes = $${paramIndex++}`);
      values.push(resolutionNotes);
    }

    if (assignedTo !== undefined) {
      setClauses.push(`assigned_to = $${paramIndex++}`);
      values.push(assignedTo);
    }

    if (setClauses.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    values.push(id);
    const query = `
      UPDATE complaints
      SET ${setClauses.join(", ")}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json({ error: "Complaint not found" }, { status: 404 });
    }

    return Response.json({ success: true, complaint: result[0] });
  } catch (error) {
    console.error("Error updating complaint:", error);
    return Response.json(
      { error: "Failed to update complaint" },
      { status: 500 },
    );
  }
}
