import { Role } from "@prisma/client";
import NextAuth from "next-auth";

declare module "next-auth" {
    interface Session {
        user: {
            id: string;
            role: Role;
            departmentId?: string | null;
            name?: string | null;
            email?: string | null;
            image?: string | null;
        };
    }

    interface User {
        role: Role;
        departmentId?: string | null;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        role: Role;
        departmentId?: string | null;
    }
}
