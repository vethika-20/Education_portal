import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig);

const authRoutes = ["/student", "/teacher", "/admin", "/api/students", "/api/teacher", "/api/admin", "/api/ai", "/api/assignments", "/api/attendance", "/api/exams", "/api/notifications", "/api/reports"];

export default auth(async function middleware(req: NextRequest & { auth?: any }) {
    const { pathname } = req.nextUrl;

    const needsAuth = authRoutes.some((route) => pathname.startsWith(route));
    if (!needsAuth) return NextResponse.next();

    if (!req.auth?.user) {
        const loginUrl = new URL("/login", req.url);
        return NextResponse.redirect(loginUrl);
    }

    const role = req.auth.user.role;

    if (pathname.startsWith("/student") && role !== "STUDENT") {
        return NextResponse.redirect(new URL(`/${role.toLowerCase()}/dashboard`, req.url));
    }

    if (pathname.startsWith("/teacher") && role !== "TEACHER") {
        return NextResponse.redirect(new URL(`/${role.toLowerCase()}/dashboard`, req.url));
    }

    if (pathname.startsWith("/admin") && role !== "ADMIN") {
        return NextResponse.redirect(new URL(`/${role.toLowerCase()}/dashboard`, req.url));
    }

    return NextResponse.next();
});

export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
