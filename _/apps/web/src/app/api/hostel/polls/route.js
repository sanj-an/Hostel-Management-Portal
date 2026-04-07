import sql from "@/app/api/utils/sql";

// GET - List active polls
export async function GET() {
  try {
    const polls = await sql`
      SELECT p.*, 
        COALESCE(
          json_agg(
            json_build_object('id', po.id, 'option_text', po.option_text)
            ORDER BY po.id
          ) FILTER (WHERE po.id IS NOT NULL),
          '[]'
        ) as options
      FROM polls p
      LEFT JOIN poll_options po ON p.id = po.poll_id
      WHERE p.closes_at > CURRENT_TIMESTAMP OR p.closes_at IS NULL
      GROUP BY p.id
      ORDER BY p.created_at DESC
    `;

    return Response.json({ polls });
  } catch (error) {
    console.error("Error fetching polls:", error);
    return Response.json({ error: "Failed to fetch polls" }, { status: 500 });
  }
}
