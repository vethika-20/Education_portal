"use client";

import { useEffect, useState } from "react";
import { FileText, Calendar, MapPin, Clock } from "lucide-react";

export default function StudentExaminationsPage() {
    const [exams, setExams] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchExams() {
            try {
                const res = await fetch("/api/exams");
                if (res.ok) {
                    const data = await res.json();
                    setExams(data.data || []);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchExams();
    }, []);

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface">
                <h1 className="text-2xl font-bold text-on-surface">Examination Schedule</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Upcoming midterm, final, and institutional assessments.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading examination schedule...
                </div>
            ) : exams.length === 0 ? (
                <div className="card p-12 text-center text-on-surface-variant">
                    No upcoming examinations scheduled.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {exams.map((exam) => (
                        <div key={exam.id} className="card p-5 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-primary-container/30 text-primary">
                                    {exam.course?.name || "Course"}
                                </span>
                                <span className="text-xs font-bold text-on-surface">
                                    Max: {exam.totalMarks} Marks
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-on-surface">{exam.title}</h3>
                            <div className="grid grid-cols-2 gap-2 text-xs text-on-surface-variant pt-2 border-t border-outline-variant/30">
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    {new Date(exam.date).toLocaleDateString()}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Clock className="h-4 w-4 text-primary" />
                                    {exam.startTime} - {exam.endTime}
                                </span>
                                <span className="flex items-center gap-1.5 col-span-2">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    Hall / Room: {exam.room}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
