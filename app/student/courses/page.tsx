"use client";

import { useEffect, useState } from "react";
import { BookOpen, Search, Users, Award, Clock } from "lucide-react";

export default function StudentCoursesPage() {
    const [courses, setCourses] = useState<any[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchCourses() {
            try {
                const res = await fetch(`/api/courses?search=${encodeURIComponent(search)}`);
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
    }, [search]);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-on-surface">Enrolled Courses</h1>
                        <p className="mt-1 text-sm text-on-surface-variant">View your registered academic courses and syllabus material.</p>
                    </div>
                    <div className="relative w-full sm:w-72">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border border-outline-variant bg-surface px-9 py-2 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
                        />
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading courses...
                </div>
            ) : courses.length === 0 ? (
                <div className="card p-12 text-center text-on-surface-variant">
                    No courses found.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <div key={course.id} className="card p-5 hover:border-primary/50 transition-all flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-primary-container/30 text-primary">
                                        {course.code}
                                    </span>
                                    <span className="text-xs text-on-surface-variant flex items-center gap-1">
                                        <Award className="h-3.5 w-3.5" />
                                        {course.credits} Credits
                                    </span>
                                </div>
                                <h3 className="mt-3 text-lg font-bold text-on-surface">{course.name}</h3>
                                <p className="mt-2 text-xs text-on-surface-variant line-clamp-2">
                                    {course.description || "Comprehensive course curriculum covering fundamental principles and practical lab applications."}
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-outline-variant/30 flex items-center justify-between text-xs text-on-surface-variant">
                                <span>Instructor: {course.teacher?.user?.name || "Faculty Member"}</span>
                                <span className="flex items-center gap-1">
                                    <Users className="h-3.5 w-3.5" />
                                    {course._count?.enrollments || 0} students
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
