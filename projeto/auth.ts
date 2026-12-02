import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { entrarApi } from "@/lib/api";
import type { Pessoa } from "@/lib/tipos";

const credenciais = z.object({
  email: z.string().email(),
  senha: z.string().min(8).max(72),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt", maxAge: 7 * 24 * 60 * 60 },
  providers: [
    Credentials({
      credentials: {
        email: { label: "E-mail", type: "email" },
        senha: { label: "Senha", type: "password" },
      },
      async authorize(credentials) {
        const dados = credenciais.safeParse(credentials);
        if (!dados.success) return null;
        try {
          const pessoa = await entrarApi(dados.data.email, dados.data.senha);
          return { id: pessoa.id, name: pessoa.nome, email: pessoa.email, papel: pessoa.papel, empresaSlug: pessoa.empresaSlug };
        } catch {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        const pessoa = user as typeof user & Pick<Pessoa, "papel" | "empresaSlug">;
        token.papel = pessoa.papel;
        token.empresaSlug = pessoa.empresaSlug ?? null;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.papel = token.papel as Pessoa["papel"];
        session.user.empresaSlug = token.empresaSlug;
      }
      return session;
    },
  },
});
