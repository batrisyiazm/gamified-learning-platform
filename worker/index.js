
import { betterAuth } from "better-auth";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Better Auth configuration
    const auth = betterAuth({
      database: env.DB,
      baseURL: new URL(request.url).origin,
      secret: env.BETTER_AUTH_SECRET,
      emailAndPassword: {
        enabled: true,
      },
      trustedOrigins: ["http://localhost:5173"],
    });

    // Authentication routes
    if (url.pathname.startsWith("/api/auth")) {
      return auth.handler(request);
    }

    // Math Kingdom API
    if (url.pathname === "/api/math-kingdom/missions" && request.method === "GET") {
      try {
        const result = await env.DB.prepare(`
          SELECT
            l.id,
            l.title,
            l.description,
            l.difficulty,
            l.order_number,
            l.xp_reward,
            q.id AS quiz_id,
            q.title AS quiz_title,
            q.passing_score
          FROM lessons l
          INNER JOIN subjects s ON s.id = l.subject_id
          LEFT JOIN quizzes q ON q.lesson_id = l.id
          WHERE s.name = ?
            AND l.is_published = 1
          ORDER BY l.order_number ASC
        `)
          .bind("Mathematics")
          .all();

        return Response.json({
          success: true,
          missions: result.results,
        });
      } catch (error) {
        console.error("Failed to retrieve missions:", error);

        return Response.json(
          { success: false, message: "Unable to retrieve missions." },
          { status: 500 }
        );
      }
    }

    // Serve React frontend
    return env.ASSETS.fetch(request);
  },
};