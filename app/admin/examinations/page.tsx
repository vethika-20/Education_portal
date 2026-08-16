"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";

export default function AdminExaminationsPage() {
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
                <h1 className="text-2xl font-bold text-on-surface">Institutional Exam Governance</h1>
                <p className="mt-1 text-sm text-on-surface-variant">Audit scheduled examinations and institutional evaluation standards.</p>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading examination schedule...
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {exams.map((exam) => (
                        <div key={exam.id} className="card p-5 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-container/30 text-primary">
                                    {exam.course?.name || "Course"}
                                </span>
                                <span className="text-xs text-on-surface-variant">
                                    {new Date(exam.date).toLocaleDateString()}
                                </span>
                            </div>
                            <h3 className="text-base font-bold text-on-surface">{exam.title}</h3>
                            <p className="text-xs text-on-surface-variant">Max Marks: {exam.totalMarks} • Room: {exam.room}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
