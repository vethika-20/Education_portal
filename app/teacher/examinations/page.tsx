"use client";

import { useEffect, useState } from "react";
import { FileText, Plus } from "lucide-react";
import { toast } from "sonner";

export default function TeacherExaminationsPage() {
    const [exams, setExams] = useState<any[]>([]);
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreate, setShowCreate] = useState(false);

    const [title, setTitle] = useState("");
    const [courseId, setCourseId] = useState("");
    const [date, setDate] = useState("");
    const [totalMarks, setTotalMarks] = useState("100");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        async function fetchData() {
            try {
                const [examRes, courseRes] = await Promise.all([
                    fetch("/api/exams"),
                    fetch("/api/courses"),
                ]);
                if (examRes.ok) {
                    const data = await examRes.json();
                    setExams(data.data || []);
                }
                if (courseRes.ok) {
                    const data = await courseRes.json();
                    setCourses(data.data || []);
                    if (data.data?.length > 0) setCourseId(data.data[0].id);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    async function handleCreate(e: React.FormEvent) {
        e.preventDefault();
        if (!title || !courseId || !date) return;
        setSubmitting(true);
        try {
            const res = await fetch("/api/exams", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title,
                    courseId,
                    date,
                    totalMarks: Number(totalMarks),
                }),
            });
            if (res.ok) {
                toast.success("Exam scheduled successfully!");
                setShowCreate(false);
                setTitle("");
                const refreshed = await fetch("/api/exams");
                if (refreshed.ok) {
                    const data = await refreshed.json();
                    setExams(data.data || []);
                }
            } else {
                toast.error("Failed to schedule exam");
            }
        } catch (err) {
            toast.error("Error scheduling exam");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-on-surface">Exam Management</h1>
                    <p className="mt-1 text-sm text-on-surface-variant">Schedule midterms/finals and input examination grades.</p>
                </div>
                <button
                    onClick={() => setShowCreate(true)}
                    className="rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-on-primary hover:bg-primary-container flex items-center gap-2"
                >
                    <Plus className="h-4 w-4" />
                    Schedule Exam
                </button>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading exams...
                </div>
            ) : exams.length === 0 ? (
                <div className="card p-12 text-center text-on-surface-variant">
                    No scheduled exams found.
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
                            <p className="text-xs text-on-surface-variant">Total Marks: {exam.totalMarks}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Exam Modal */}
            {showCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="card w-full max-w-md p-6 space-y-4 bg-surface">
                        <h3 className="text-lg font-bold text-on-surface">Schedule New Exam</h3>
                        <form onSubmit={handleCreate} className="space-y-4 text-xs">
                            <div>
                                <label className="font-medium text-on-surface">Exam Title</label>
                                <input
                                    type="text"
                                    required
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                />
                            </div>
                            <div>
                                <label className="font-medium text-on-surface">Course</label>
                                <select
                                    value={courseId}
                                    onChange={(e) => setCourseId(e.target.value)}
                                    className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                >
                                    {courses.map((c) => (
                                        <option key={c.id} value={c.id}>
                                            {c.code} - {c.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="font-medium text-on-surface">Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    />
                                </div>
                                <div>
                                    <label className="font-medium text-on-surface">Total Marks</label>
                                    <input
                                        type="number"
                                        required
                                        value={totalMarks}
                                        onChange={(e) => setTotalMarks(e.target.value)}
                                        className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowCreate(false)}
                                    className="rounded-lg border border-outline-variant px-4 py-2 font-medium text-on-surface hover:bg-surface-container-low"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="rounded-lg bg-primary px-4 py-2 font-semibold text-on-primary hover:bg-primary-container disabled:opacity-70"
                                >
                                    {submitting ? "Scheduling..." : "Confirm Schedule"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
