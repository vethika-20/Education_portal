export type Trend = "IMPROVING" | "DECLINING" | "STABLE";

export function calculateGPA(points: number[], credits: number[]) {
    if (points.length === 0 || points.length !== credits.length) return 0;
    const total = points.reduce((acc, p, idx) => acc + p * credits[idx], 0);
    const totalCredits = credits.reduce((acc, c) => acc + c, 0);
    return totalCredits ? Number((total / totalCredits).toFixed(2)) : 0;
}

export function calculateAttendance(present: number, total: number) {
    if (!total) return 0;
    return Number(((present / total) * 100).toFixed(2));
}

export function calculateAssignmentAverage(scores: number[]) {
    if (!scores.length) return 0;
    return Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2));
}

export function calculateExamAverage(scores: number[]) {
    if (!scores.length) return 0;
    return Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2));
}

export function calculateCoursePerformance(
    attendancePct: number,
    assignmentAvg: number,
    examAvg: number,
) {
    const score = attendancePct * 0.3 + assignmentAvg * 0.3 + examAvg * 0.4;
    return Number(score.toFixed(2));
}

export function calculateAcademicTrend(previous: number, current: number): Trend {
    if (current - previous > 1) return "IMPROVING";
    if (previous - current > 1) return "DECLINING";
    return "STABLE";
}

export type RiskWeights = {
    attendance: number;
    assignment: number;
    exam: number;
    gpaTrend: number;
};

export const DEFAULT_RISK_WEIGHTS: RiskWeights = {
    attendance: 0.3,
    assignment: 0.2,
    exam: 0.3,
    gpaTrend: 0.2,
};

export function calculateAcademicRiskScore(
    metrics: {
        attendancePct: number;
        assignmentAvg: number;
        examAvg: number;
        gpaTrendPct: number;
    },
    weights: RiskWeights = DEFAULT_RISK_WEIGHTS,
) {
    const attendanceRisk = (100 - metrics.attendancePct) * weights.attendance;
    const assignmentRisk = (100 - metrics.assignmentAvg) * weights.assignment;
    const examRisk = (100 - metrics.examAvg) * weights.exam;
    const gpaTrendRisk = Math.max(0, -metrics.gpaTrendPct) * weights.gpaTrend;

    const score = Math.max(0, Math.min(100, attendanceRisk + assignmentRisk + examRisk + gpaTrendRisk));

    const level = score <= 25 ? "LOW" : score <= 50 ? "MODERATE" : score <= 75 ? "HIGH" : "CRITICAL";

    return {
        score: Number(score.toFixed(2)),
        level,
        components: {
            attendanceRisk: Number(attendanceRisk.toFixed(2)),
            assignmentRisk: Number(assignmentRisk.toFixed(2)),
            examRisk: Number(examRisk.toFixed(2)),
            gpaTrendRisk: Number(gpaTrendRisk.toFixed(2)),
        },
    };
}
