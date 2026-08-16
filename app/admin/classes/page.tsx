"use client";

import { useEffect, useState } from "react";
import { Layers } from "lucide-react";

export default function AdminClassesPage() {
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchClasses() {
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
        fetchClasses();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Institutional Classes Overview</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Class schedule and lecture assignments across academic semesters.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading class overview...
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {courses.map((c) => (
                        <div key={c.id} className="card p-5 space-y-2">
                            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-container/30 text-primary">
                                {c.code}
                            </span>
                            <h3 className="text-base font-bold text-on-surface">{c.name}</h3>
                            <p className="text-xs text-on-surface-variant">Semester {c.semester} • Credits: {c.credits}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
