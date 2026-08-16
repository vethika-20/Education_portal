import {
    calculateAcademicRiskScore,
    calculateAcademicTrend,
    calculateAssignmentAverage,
    calculateAttendance,
    calculateExamAverage,
} from "@/lib/analytics/performance";
import {
    getStudentAssignments,
    getStudentByUserId,
    getStudentInsights,
    getStudentRecommendations,
    getStudentRisk,
} from "@/server/repositories/student.repository";

export async function getStudentMe(userId: string) {
    const student = await getStudentByUserId(userId);
    if (!student) return null;

    return {
        id: student.id,
        name: student.user.name,
        email: student.user.email,
        studentId: student.studentId,
        gpa: student.gpa,
        semester: student.semester,
        year: student.year,
        overallAttendance: student.overallAttendance,
    };
}

export async function getStudentPerformance(userId: string) {
    const student = await getStudentByUserId(userId);
    if (!student) return null;

    const presentCount = student.attendanceRecords.filter((a) => a.status === "PRESENT").length;
    const attendancePct = calculateAttendance(presentCount, student.attendanceRecords.length);

    const assignmentScores = student.submissions
        .filter((s) => s.marks !== null)
        .map((s) => Number(s.marks));

    const examScores = student.examResults.map((r) => r.percentage);

    const assignmentAvg = calculateAssignmentAverage(assignmentScores);
    const examAvg = calculateExamAverage(examScores);

    const latest = student.academicRecords[0];
    const previous = student.academicRecords[1];

    const trend = latest && previous ? calculateAcademicTrend(previous.gpa, latest.gpa) : "STABLE";
    const gpaTrendPct = latest && previous ? Number((((latest.gpa - previous.gpa) / previous.gpa) * 100).toFixed(2)) : 0;

    const risk = calculateAcademicRiskScore({
        attendancePct,
        assignmentAvg,
        examAvg,
        gpaTrendPct,
    });

    return {
        gpa: student.gpa,
        attendancePct,
        assignmentAvg,
        examAvg,
        trend,
        gpaTrendPct,
        risk,
        chart: student.academicRecords
            .slice()
            .reverse()
            .map((record) => ({
                semester: `Sem ${record.semester}`,
                gpa: record.gpa,
                attendance: record.attendance,
                assignmentAvg: record.assignmentAvg,
                examAvg: record.examAvg,
            })),
    };
}

export async function getStudentAttendance(userId: string) {
    const student = await getStudentByUserId(userId);
    if (!student) return null;

    const monthly = student.attendanceRecords.reduce<Record<string, { total: number; present: number }>>(
        (acc, rec) => {
            const key = rec.date.toISOString().slice(0, 7);
            acc[key] = acc[key] || { total: 0, present: 0 };
            acc[key].total += 1;
            if (rec.status === "PRESENT") acc[key].present += 1;
            return acc;
        },
        {},
    );

    const trend = Object.entries(monthly).map(([month, stats]) => ({
        month,
        percentage: calculateAttendance(stats.present, stats.total),
    }));

    return {
        overall: student.overallAttendance,
        recent: trend,
        records: student.attendanceRecords,
    };
}

export async function getStudentResults(userId: string) {
    const student = await getStudentByUserId(userId);
    if (!student) return null;

    return student.examResults.map((result) => ({
        id: result.id,
        exam: result.exam.title,
        course: result.exam.course.name,
        marks: result.marks,
        grade: result.grade,
        percentage: result.percentage,
        date: result.exam.date,
    }));
}

export async function getStudentAssignmentsData(userId: string) {
    const student = await getStudentByUserId(userId);
    if (!student) return null;
    return getStudentAssignments(student.id);
}

export async function getStudentInsightsData(userId: string) {
    return getStudentInsights(userId);
}

export async function getStudentRecommendationsData(userId: string) {
    return getStudentRecommendations(userId);
}

export async function getStudentRiskData(userId: string) {
    return getStudentRisk(userId);
}
