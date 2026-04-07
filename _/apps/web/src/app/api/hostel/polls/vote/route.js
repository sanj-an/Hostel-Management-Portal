import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const body = await request.json();
    const { pollId, studentId, optionId } = body;

    if (!pollId || !studentId || !optionId) {
      return Response.json(
        { error: "Poll ID, student ID, and option ID are required" },
        { status: 400 },
      );
    }

    // Check if user already voted
    const existingVote = await sql`
      SELECT id FROM poll_votes
      WHERE poll_id = ${pollId} AND student_id = ${studentId}
    `;

    if (existingVote.length > 0) {
      return Response.json(
        { error: "You have already voted in this poll" },
        { status: 409 },
      );
    }

    // Record vote
    const result = await sql`
      INSERT INTO poll_votes (poll_id, student_id, option_id)
      VALUES (${pollId}, ${studentId}, ${optionId})
      RETURNING *
    `;

    // Get updated poll results
    const pollResults = await sql`
      SELECT po.id, po.option_text, COUNT(pv.id) as vote_count
      FROM poll_options po
      LEFT JOIN poll_votes pv ON po.id = pv.option_id
      WHERE po.poll_id = ${pollId}
      GROUP BY po.id, po.option_text
      ORDER BY po.id
    `;

    return Response.json({
      success: true,
      vote: result[0],
      results: pollResults,
    });
  } catch (error) {
    console.error("Error submitting vote:", error);
    return Response.json({ error: "Failed to submit vote" }, { status: 500 });
  }
}
