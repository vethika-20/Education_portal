import { getTeacherByUserId } from "@/server/repositories/teacher.repository";
import { calculateAssignmentAverage, calculateAttendance, calculateExamAverage } from "@/lib/analytics/performance";

export async function getTeacherDashboard(userId: string) {
    const teacher = await getTeacherByUserId(userId);
    if (!teacher) return null;

    const allStudents = new Set<string>();
    const assignmentScores: number[] = [];
    const examScores: number[] = [];
    let attendancePresent = 0;
    let attendanceTotal = 0;

    teacher.courses.forEach((course) => {
        course.enrollments.forEach((e) => allStudents.add(e.studentId));
        course.assignments.forEach((a) => {
            a.submissions.forEach((s) => {
                if (s.marks !== null) assignmentScores.push(Number(s.marks));
            });
        });

        course.exams.forEach((e) => {
            e.results.forEach((r) => examScores.push(r.percentage));
        });

        course.attendance.forEach((a) => {
            attendanceTotal += 1;
            if (a.status === "PRESENT") attendancePresent += 1;
        });
    });

    return {
        teacher: {
            id: teacher.id,
            name: teacher.user.name,
            designation: teacher.designation,
        },
        stats: {
            courseCount: teacher.courses.length,
            studentCount: allStudents.size,
            classAverage: calculateExamAverage(examScores),
            attendancePct: calculateAttendance(attendancePresent, attendanceTotal),
            assignmentAvg: calculateAssignmentAverage(assignmentScores),
            examAvg: calculateExamAverage(examScores),
        },
        courses: teacher.courses.map((c) => ({
            id: c.id,
            code: c.code,
            name: c.name,
            studentCount: c.enrollments.length,
        })),
    };
}
