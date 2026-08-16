import { NextRequest } from "next/server";
import { requireRole } from "@/lib/auth/rbac";
import { prisma } from "@/lib/db/prisma";
import { badRequest, ok, serverError } from "@/lib/utils/api";
import Papa from "papaparse";
import jsPDF from "jspdf";

export async function GET(req: NextRequest) {
    try {
        await requireRole(["TEACHER", "ADMIN"]);

        const type = req.nextUrl.searchParams.get("type") || "student-performance";
        const format = req.nextUrl.searchParams.get("format") || "csv";

        const records = await prisma.academicRecord.findMany({
            include: { student: { include: { user: true } } },
            orderBy: { createdAt: "desc" },
            take: 200,
        });

        const rows = records.map((r) => ({
            student: r.student.user.name,
            semester: r.semester,
            year: r.year,
            gpa: r.gpa,
            attendance: r.attendance,
            assignmentAvg: r.assignmentAvg,
            examAvg: r.examAvg,
        }));

        if (format === "csv") {
            const csv = Papa.unparse(rows);
            return new Response(csv, {
                headers: {
                    "Content-Type": "text/csv",
                    "Content-Disposition": `attachment; filename=${type}.csv`,
                },
            });
        }

        if (format === "pdf") {
            const doc = new jsPDF();
            doc.text("EduMind AI Report", 14, 20);
            doc.text(`Type: ${type}`, 14, 30);
            rows.slice(0, 25).forEach((row, idx) => {
                doc.text(`${idx + 1}. ${row.student} | GPA ${row.gpa} | Att ${row.attendance}%`, 14, 42 + idx * 6);
            });
            const buffer = Buffer.from(doc.output("arraybuffer"));

            return new Response(buffer, {
                headers: {
                    "Content-Type": "application/pdf",
                    "Content-Disposition": `attachment; filename=${type}.pdf`,
                },
            });
        }

        return badRequest("Unsupported format");
    } catch (error) {
        return serverError(error instanceof Error ? error.message : undefined);
    }
}
