"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, Check, X, Clock } from "lucide-react";
import { toast } from "sonner";

export default function TeacherAttendancePage() {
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

    function handleMarkAttendance(courseName: string) {
        toast.success(`Attendance session logged for ${courseName}`);
    }

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Mark Class Attendance</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Log student presence and generate participation metrics for assigned courses.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading attendance manager...
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {courses.map((course) => (
                        <div key={course.id} className="card p-5 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-container/30 text-primary">
                                    {course.code}
                                </span>
                                <span className="text-xs text-on-surface-variant">{course._count?.enrollments || 0} enrolled</span>
                            </div>
                            <h3 className="text-base font-bold text-on-surface">{course.name}</h3>
                            <button
                                onClick={() => handleMarkAttendance(course.name)}
                                className="w-full rounded-lg bg-primary py-2 text-xs font-semibold text-on-primary hover:bg-primary-container"
                            >
                                Take Today's Attendance
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
