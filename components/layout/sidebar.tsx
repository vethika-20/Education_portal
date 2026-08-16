"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Role } from "@prisma/client";
import {
    BarChart3,
    Bell,
    BookOpen,
    ClipboardList,
    GraduationCap,
    LayoutDashboard,
    Settings,
    Shield,
    User,
    Users,
    FileText,
    Brain,
    CalendarCheck,
    Layers,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

type SidebarItem = {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
};

const studentItems: SidebarItem[] = [
    { label: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
    { label: "Courses", href: "/student/courses", icon: BookOpen },
    { label: "Assignments", href: "/student/assignments", icon: ClipboardList },
    { label: "Attendance", href: "/student/attendance", icon: CalendarCheck },
    { label: "Examinations", href: "/student/examinations", icon: FileText },
    { label: "Results", href: "/student/results", icon: BarChart3 },
    { label: "AI Insights", href: "/student/ai-insights", icon: Brain },
    { label: "Notifications", href: "/student/notifications", icon: Bell },
    { label: "Profile", href: "/student/profile", icon: User },
    { label: "Settings", href: "/student/settings", icon: Settings },
];

const teacherItems: SidebarItem[] = [
    { label: "Dashboard", href: "/teacher/dashboard", icon: LayoutDashboard },
    { label: "Courses", href: "/teacher/courses", icon: BookOpen },
    { label: "Classes", href: "/teacher/classes", icon: Layers },
    { label: "Assignments", href: "/teacher/assignments", icon: ClipboardList },
    { label: "Attendance", href: "/teacher/attendance", icon: CalendarCheck },
    { label: "Examinations", href: "/teacher/examinations", icon: FileText },
    { label: "Students", href: "/teacher/students", icon: Users },
    { label: "AI Insights", href: "/teacher/ai-insights", icon: Brain },
    { label: "Notifications", href: "/teacher/notifications", icon: Bell },
    { label: "Profile", href: "/teacher/profile", icon: User },
];

const adminItems: SidebarItem[] = [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Students", href: "/admin/students", icon: GraduationCap },
    { label: "Teachers", href: "/admin/teachers", icon: Users },
    { label: "Courses", href: "/admin/courses", icon: BookOpen },
    { label: "Classes", href: "/admin/classes", icon: Layers },
    { label: "Examinations", href: "/admin/examinations", icon: FileText },
    { label: "Academic Records", href: "/admin/academic-records", icon: ClipboardList },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { label: "AI Intelligence", href: "/admin/ai-intelligence", icon: Brain },
    { label: "Reports", href: "/admin/reports", icon: Shield },
    { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function Sidebar({ role }: { role: Role }) {
    const pathname = usePathname();
    const items = role === "STUDENT" ? studentItems : role === "TEACHER" ? teacherItems : adminItems;

    return (
        <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col bg-surface border-r border-outline-variant/30 p-6 z-40">
            <div className="mb-6 flex items-center gap-2">
                <div className="h-10 w-10 rounded-lg bg-primary-container/20 border border-primary/20 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5 text-primary" />
                </div>
                <div className="text-xl font-semibold text-primary">EduMind AI</div>
            </div>

            <nav className="flex flex-col gap-1 overflow-y-auto">
                {items.map((item) => {
                    const active = pathname === item.href;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                                active
                                    ? "bg-primary-container text-on-primary-container font-semibold"
                                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
                            )}
                        >
                            <Icon className="h-4 w-4" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
