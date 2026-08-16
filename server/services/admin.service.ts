import { getAdminOverview } from "@/server/repositories/admin.repository";

export async function getAdminDashboard() {
    const data = await getAdminOverview();

    const avgGpa = data.records.length
        ? Number((data.records.reduce((acc, r) => acc + r.gpa, 0) / data.records.length).toFixed(2))
        : 0;

    const avgAttendance = data.records.length
        ? Number((data.records.reduce((acc, r) => acc + r.attendance, 0) / data.records.length).toFixed(2))
        : 0;

    const riskDistribution = data.risks.reduce<Record<string, number>>((acc, risk) => {
        acc[risk.level] = (acc[risk.level] ?? 0) + 1;
        return acc;
    }, {});

    return {
        totalStudents: data.students,
        totalTeachers: data.teachers,
        totalCourses: data.courses,
        averageGpa: avgGpa,
        averageAttendance: avgAttendance,
        atRiskStudents: (riskDistribution.HIGH ?? 0) + (riskDistribution.CRITICAL ?? 0),
        riskDistribution,
    };
}
