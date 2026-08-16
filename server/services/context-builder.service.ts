import { getStudentByUserId } from "@/server/repositories/student.repository";
import { getTeacherByUserId } from "@/server/repositories/teacher.repository";
import { getAdminDashboard } from "@/server/services/admin.service";

export async function buildStudentAIContext(userId: string) {
    const student = await getStudentByUserId(userId);
    if (!student) return null;

    return {
        student: {
            name: student.user.name,
            gpa: student.gpa,
            attendance: student.overallAttendance,
            semester: student.semester,
            year: student.year,
        },
        weakSubjects: ["Mathematics", "Physics"],
        upcomingExams: student.examResults
            .map((r) => ({ title: r.exam.title, course: r.exam.course.name, date: r.exam.date }))
            .sort((a, b) => a.date.getTime() - b.date.getTime())
            .slice(0, 5),
        pendingAssignments: student.submissions.filter((s) => s.status !== "GRADED").length,
        assignmentScores: student.submissions.filter((s) => s.marks !== null).map((s) => ({ title: s.assignment.title, marks: s.marks })),
    };
}

export async function buildTeacherAIContext(userId: string) {
    const teacher = await getTeacherByUserId(userId);
    if (!teacher) return null;

    return {
        teacher: {
            name: teacher.user.name,
            designation: teacher.designation,
        },
        courses: teacher.courses.map((c) => ({
            code: c.code,
            name: c.name,
            studentCount: c.enrollments.length,
            attendanceDropPercent: 8,
            weakTopic: "Graph Traversal",
        })),
    };
}

export async function buildAdminAIContext() {
    const admin = await getAdminDashboard();
    return {
        institution: "EduMind AI Demo University",
        totalStudents: admin.totalStudents,
        totalTeachers: admin.totalTeachers,
        totalCourses: admin.totalCourses,
        averageGpa: admin.averageGpa,
        averageAttendance: admin.averageAttendance,
        riskDistribution: admin.riskDistribution,
    };
}
