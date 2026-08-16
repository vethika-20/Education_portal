"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type Role = "STUDENT" | "TEACHER" | "ADMIN";

export default function LoginPage() {
    const router = useRouter();
    const [role, setRole] = useState<Role>("STUDENT");
    const [email, setEmail] = useState("student@edumind.ai");
    const [password, setPassword] = useState("Demo@123");
    const [loading, setLoading] = useState(false);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);

        try {
            const targetUrl = role === "STUDENT" ? "/student/dashboard" : role === "TEACHER" ? "/teacher/dashboard" : "/admin/dashboard";

            const result = await signIn("credentials", {
                email,
                password,
                redirect: false,
                redirectTo: targetUrl,
                callbackUrl: targetUrl,
            });

            setLoading(false);

            if (result?.error) {
                console.error("SignIn error result:", result);
                toast.error(`Login failed: ${result.error}`);
                return;
            }

            toast.success("Login successful");
            router.push(targetUrl);
            router.refresh();
        } catch (err: any) {
            setLoading(false);
            console.error("Submit exception:", err);
            toast.error(err?.message || "Invalid credentials");
        }
    }

    return (
        <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-surface">
            <section className="hidden lg:flex relative border-r border-outline-variant/30 bg-surface-variant p-12">
                <div className="m-auto max-w-md">
                    <h1 className="text-5xl font-bold text-on-surface leading-tight">Elevate Institutional Intelligence.</h1>
                    <p className="mt-6 text-lg text-on-surface-variant">AI-driven curriculum management, risk detection, and academic analytics in one platform.</p>
                </div>
            </section>

            <section className="flex items-center justify-center p-6 sm:p-12">
                <div className="w-full max-w-[420px]">
                    <h2 className="text-3xl font-semibold text-center text-on-surface">Welcome Back</h2>
                    <p className="mt-2 text-center text-on-surface-variant">Sign in to access your dashboard.</p>

                    <div className="mt-6 grid grid-cols-3 gap-2 rounded-lg border border-outline-variant/30 bg-surface-container-low p-1">
                        {(["STUDENT", "TEACHER", "ADMIN"] as Role[]).map((value) => (
                            <button
                                key={value}
                                type="button"
                                onClick={() => {
                                    setRole(value);
                                    setEmail(value === "STUDENT" ? "student@edumind.ai" : value === "TEACHER" ? "teacher@edumind.ai" : "admin@edumind.ai");
                                }}
                                className={`rounded-md px-2 py-2 text-xs font-medium ${role === value ? "bg-surface text-primary border border-outline-variant/20" : "text-on-surface-variant"}`}
                            >
                                {value}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={onSubmit} className="mt-6 space-y-4">
                        <div>
                            <label className="text-sm text-on-surface">Institutional Email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-on-surface">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-3 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-primary py-3 text-on-primary font-medium hover:bg-primary-container disabled:opacity-70"
                        >
                            {loading ? "Signing in..." : "Sign In to EduMind"}
                        </button>
                    </form>

                    {process.env.NODE_ENV === "development" ? (
                        <div className="mt-6 rounded-lg border border-outline-variant/30 bg-surface-container-low p-3 text-xs text-on-surface-variant">
                            Demo credentials:
                            <div>Student: student@edumind.ai / Demo@123</div>
                            <div>Teacher: teacher@edumind.ai / Demo@123</div>
                            <div>Admin: admin@edumind.ai / Demo@123</div>
                        </div>
                    ) : null}
                </div>
            </section>
        </main>
    );
}
