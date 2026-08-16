"use client";

import { useEffect, useState } from "react";
import { ClipboardList, Plus, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function TeacherAssignmentsPage() {
    const [assignments, setAssignments] = useState<any[]>([]);
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreate, setShowCreate] = useState(false);

    const [title, setTitle] = useState("");
    const [courseId, setCourseId] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [maxMarks, setMaxMarks] = useState("100");
    const [instructions, setInstructions] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        async function fetchData() {
            try {
                const [assignRes, courseRes] = await Promise.all([
                    fetch("/api/assignments"),
                    fetch("/api/courses"),
                ]);
                if (assignRes.ok) {
                    const data = await assignRes.json();
                    setAssignments(data.data || []);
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
        if (!title || !courseId || !dueDate) return;
        setSubmitting(true);
        try {
            const res = await fetch("/api/assignments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title,
                    courseId,
                    dueDate,
                    maxMarks: Number(maxMarks),
                    instructions,
                }),
            });
            if (res.ok) {
                toast.success("Assignment created successfully!");
                setShowCreate(false);
                setTitle("");
                setInstructions("");
                // refresh
                const refreshed = await fetch("/api/assignments");
                if (refreshed.ok) {
                    const data = await refreshed.json();
                    setAssignments(data.data || []);
                }
            } else {
                toast.error("Failed to create assignment");
            }
        } catch (err) {
            toast.error("Error creating assignment");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="space-y-8">
            <div className="card p-6 border-l-4 border-l-primary bg-gradient-to-r from-surface-container-low to-surface flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-on-surface">Assignment Management</h1>
                    <p className="mt-1 text-sm text-on-surface-variant">Create tasks, set deadlines, and grade student submissions.</p>
                </div>
                <button
                    onClick={() => setShowCreate(true)}
                    className="rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-on-primary hover:bg-primary-container flex items-center gap-2"
                >
                    <Plus className="h-4 w-4" />
                    Create Assignment
                </button>
            </div>

            {loading ? (
                <div className="flex h-64 items-center justify-center text-on-surface-variant">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent mr-3"></div>
                    Loading assignments...
                </div>
            ) : assignments.length === 0 ? (
                <div className="card p-12 text-center text-on-surface-variant">
                    No assignments created yet.
                </div>
            ) : (
                <div className="space-y-4">
                    {assignments.map((assignment) => (
                        <div key={assignment.id} className="card p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-container/30 text-primary">
                                        {assignment.course?.name || "Course"}
                                    </span>
                                    <span className="text-xs text-on-surface-variant">
                                        Due: {new Date(assignment.dueDate).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="text-base font-bold text-on-surface">{assignment.title}</h3>
                                <p className="text-xs text-on-surface-variant max-w-xl">{assignment.instructions || "No detailed instructions provided."}</p>
                            </div>
                            <div className="text-right">
                                <span className="text-xs font-bold text-on-surface">
                                    Submissions: {assignment._count?.submissions || 0}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Assignment Modal */}
            {showCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="card w-full max-w-lg p-6 space-y-4 bg-surface">
                        <h3 className="text-lg font-bold text-on-surface">Create New Assignment</h3>
                        <form onSubmit={handleCreate} className="space-y-4 text-xs">
                            <div>
                                <label className="font-medium text-on-surface">Title</label>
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
                                    <label className="font-medium text-on-surface">Due Date</label>
                                    <input
                                        type="date"
                                        required
                                        value={dueDate}
                                        onChange={(e) => setDueDate(e.target.value)}
                                        className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    />
                                </div>
                                <div>
                                    <label className="font-medium text-on-surface">Max Marks</label>
                                    <input
                                        type="number"
                                        required
                                        value={maxMarks}
                                        onChange={(e) => setMaxMarks(e.target.value)}
                                        className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="font-medium text-on-surface">Instructions</label>
                                <textarea
                                    rows={3}
                                    value={instructions}
                                    onChange={(e) => setInstructions(e.target.value)}
                                    className="mt-1 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                />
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
                                    {submitting ? "Creating..." : "Publish Assignment"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
