
import { betterAuth } from "better-auth";

export default {
  async fetch(request, env) {
    const auth = betterAuth({
      database: env.DB,
      baseURL: new URL(request.url).origin,
      secret: env.BETTER_AUTH_SECRET,
      emailAndPassword: {
        enabled: true,
      },
      trustedOrigins: ["http://localhost:5173"],
    });

    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/auth")) {
      return auth.handler(request);
    }

    return env.ASSETS.fetch(request);
  },
};
