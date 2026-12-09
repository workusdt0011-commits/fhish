import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

const AUTH_SECRET = process.env.AUTH_SECRET || "default_secret_for_emergency_login_only";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: AUTH_SECRET,
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      authorize: async (c) => {
        const inputEmail = String(c?.email ?? "");
        const inputPw = String(c?.password ?? "");
        
        const adminEmail = process.env.ADMIN_EMAIL || "rohitkumar@gmail.com";

        if (inputEmail !== adminEmail) {
          throw new Error("WRONG_EMAIL");
        }

        const hash = process.env.ADMIN_PASSWORD_HASH;
        if (hash) {
          const ok = await bcrypt.compare(inputPw, hash);
          if (ok) return { id: "admin", email: inputEmail, name: "Operator" };
        }
        
        throw new Error("WRONG_PASSWORD");
      }
    })
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.role = "admin";
      return token;
    },
    session({ session, token }) {
      if (session.user) (session.user as any).role = token.role;
      return session;
    }
  },
  pages: { signIn: "/admin/login" },
  session: { strategy: "jwt", maxAge: 60 * 60 * 12 }
});
