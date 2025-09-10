import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import jwt from "jsonwebtoken";

export const runtime = "nodejs";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "consent", // 👈 force consent every time
          access_type: "offline", // 👈 also gets refresh_token
          response_type: "code",
        },
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if (user && account) {
        // On first sign in, add the user to the backend
        const res = await fetch("http://localhost:8000/api/v1/user/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: user.email,
            name: user.name,
            provider: account.provider,
          }),
        });
        const data = await res.json();
        // console.log("[signin] Add user response:", data);
        if (!res.ok && res.status !== 409) {
          console.error("Failed to add user to backend");
          return false;
        }

        if (!data.data?.id) {
          // console.error("User ID not returned from backend");
          return false;
        }

        user.id = data.data.id;
        console.log("[signin] User ID set to:", user.id);
        // console.log("[signin] data",data)
        return true; // Assuming the backend returns the user ID in the response
      }
      return true;
    },
    // async jwt({ token, user }) {
    //   console.log("[JWT] JWT callback:", { token, user});
    //   // Persist the OAuth access_token to the token right after signin
    //   if (token && user && user.id && user.email) {
    //     token.id = user.id;
    //     token.email = user.email;
    //     console.log("[JWT] Token updated with user ID:", token);
    //   }
    //   return token;
    // },
    async session({ session, token }) {
      // console.log("[session] Session callback:", { session, token });
      // Send properties to the client, like an access_token from a provider.
      if (session && session.user) {
        if (token.id) {
          session.user.id = token.id as string;
          session.authToken = jwt.sign(
            { userId: token.id, email: token.email },
            process.env.JWT_AUTH_SECRET!,
            { expiresIn: "7d" }
          );
          // console.log("[session] Session user ID set to:", session.user.id);
          // console.log("[session] Session authToken:", session.authToken);
          // console.log("[session] Session object:", session);
        }
      }
      return session;
    },
  },
});

