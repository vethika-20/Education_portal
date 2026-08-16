"use client";

import { useEffect, useState } from "react";
import { BookOpen, Users, Plus } from "lucide-react";
import { toast } from "sonner";

export default function TeacherCoursesPage() {
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchCourses() {
            try {
                const res = await fetch("/api/courses");
                if (res.ok) {
                    const data = await res.json();
                    setCourses(data.data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchCourses();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-on-surface">Assigned Courses</h1>
                    <p className="mt-1 text-sm text-on-surface-variant">Manage curriculum, view student enrollments, and track course analytics.</p>
                </div>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading assigned courses...
                </div>
            ) : courses.length === 0 ? (
                <div className="card p-12 text-center text-on-surface-variant">
                    No active courses assigned.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <div key={course.id} className="card p-5 space-y-4 hover:border-primary/50 transition-all">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-primary-container/30 text-primary">
                                    {course.code}
                                </span>
                                <span className="text-xs text-on-surface-variant flex items-center gap-1">
                                    <Users className="h-3.5 w-3.5" />
                                    {course._count?.enrollments || 0} students
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-on-surface">{course.name}</h3>
                            <p className="text-xs text-on-surface-variant line-clamp-2">{course.description || "Course materials & practical lectures."}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
