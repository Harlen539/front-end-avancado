import type { DefaultSession } from "next-auth";
import type { JWT as DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & { id: string; papel: "candidata" | "empresa"; empresaSlug?: string | null };
  }
  interface User {
    papel: "candidata" | "empresa";
    empresaSlug?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    papel?: "candidata" | "empresa";
    empresaSlug?: string | null;
  }
}
