import { PrismaClient, RecommendationPriority, RiskLevel, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    await prisma.chatMessage.deleteMany();
    await prisma.chatConversation.deleteMany();
    await prisma.studyPlan.deleteMany();
    await prisma.courseMaterial.deleteMany();
    await prisma.notification.deleteMany();
    await prisma.academicRisk.deleteMany();
    await prisma.aIRecommendation.deleteMany();
    await prisma.aIInsight.deleteMany();
    await prisma.academicRecord.deleteMany();
    await prisma.examResult.deleteMany();
    await prisma.exam.deleteMany();
    await prisma.attendance.deleteMany();
    await prisma.assignmentSubmission.deleteMany();
    await prisma.assignment.deleteMany();
    await prisma.class.deleteMany();
    await prisma.enrollment.deleteMany();
    await prisma.course.deleteMany();
    await prisma.admin.deleteMany();
    await prisma.teacher.deleteMany();
    await prisma.student.deleteMany();
    await prisma.user.deleteMany();
    await prisma.department.deleteMany();

    const cs = await prisma.department.create({
        data: { name: "Computer Science", code: "CSE" },
    });

    const hash = await bcrypt.hash("Demo@123", 12);

    const adminUser = await prisma.user.create({
        data: {
            name: "Admin User",
            email: "admin@edumind.ai",
            passwordHash: hash,
            role: Role.ADMIN,
            departmentId: cs.id,
        },
    });
    await prisma.admin.create({ data: { userId: adminUser.id } });

    const teachers = await Promise.all(
        [
            { name: "Dr. Julian Vane", email: "teacher@edumind.ai", designation: "Senior Lecturer", employeeId: "T-1001" },
            { name: "Prof. Maya Chen", email: "maya@edumind.ai", designation: "Assistant Professor", employeeId: "T-1002" },
            { name: "Dr. Omar Singh", email: "omar@edumind.ai", designation: "Associate Professor", employeeId: "T-1003" },
        ].map(async (t) => {
            const user = await prisma.user.create({
                data: {
                    name: t.name,
                    email: t.email,
                    passwordHash: hash,
                    role: Role.TEACHER,
                    departmentId: cs.id,
                },
            });
            return prisma.teacher.create({
                data: {
                    userId: user.id,
                    employeeId: t.employeeId,
                    designation: t.designation,
                },
            });
        }),
    );

    const courses = await Promise.all([
        prisma.course.create({
            data: {
                code: "CS301",
                name: "Data Structures",
                description: "Core data structures and algorithmic patterns.",
                credits: 4,
                semester: 3,
                departmentId: cs.id,
                teacherId: teachers[0].id,
            },
        }),
        prisma.course.create({
            data: {
                code: "MA201",
                name: "Mathematics",
                description: "Discrete mathematics and linear algebra.",
                credits: 3,
                semester: 2,
                departmentId: cs.id,
                teacherId: teachers[1].id,
            },
        }),
        prisma.course.create({
            data: {
                code: "PH301",
                name: "Physics",
                description: "Applied physics for computing systems.",
                credits: 3,
                semester: 3,
                departmentId: cs.id,
                teacherId: teachers[2].id,
            },
        }),
        prisma.course.create({
            data: {
                code: "CS401",
                name: "Computer Networks",
                description: "Networking fundamentals and architectures.",
                credits: 4,
                semester: 4,
                departmentId: cs.id,
                teacherId: teachers[0].id,
            },
        }),
        prisma.course.create({
            data: {
                code: "CS402",
                name: "Database Systems",
                description: "Database design and query optimization.",
                credits: 4,
                semester: 4,
                departmentId: cs.id,
                teacherId: teachers[1].id,
            },
        }),
        prisma.course.create({
            data: {
                code: "CS403",
                name: "Operating Systems",
                description: "Operating system internals and scheduling.",
                credits: 4,
                semester: 4,
                departmentId: cs.id,
                teacherId: teachers[2].id,
            },
        }),
        prisma.course.create({
            data: {
                code: "CS404",
                name: "AI Fundamentals",
                description: "Machine learning foundations and practical models.",
                credits: 4,
                semester: 5,
                departmentId: cs.id,
                teacherId: teachers[0].id,
            },
        }),
        prisma.course.create({
            data: {
                code: "CS405",
                name: "Software Engineering",
                description: "Modern software engineering practices.",
                credits: 4,
                semester: 5,
                departmentId: cs.id,
                teacherId: teachers[1].id,
            },
        }),
    ]);

    const studentSeeds = Array.from({ length: 20 }).map((_, idx) => ({
        name: idx === 0 ? "Alex Johnson" : `Student ${idx + 1}`,
        email: idx === 0 ? "student@edumind.ai" : `student${idx + 1}@edumind.ai`,
        studentId: `S-${(1000 + idx).toString()}`,
        gpa: idx === 0 ? 8.4 : Number((7.1 + (idx % 5) * 0.28).toFixed(2)),
        attendance: idx === 0 ? 86 : 74 + (idx % 7) * 3,
        semester: (idx % 4) + 2,
        year: idx < 10 ? 2 : 3,
    }));

    const students = [];
    for (const [idx, s] of studentSeeds.entries()) {
        const user = await prisma.user.create({
            data: {
                name: s.name,
                email: s.email,
                passwordHash: hash,
                role: Role.STUDENT,
                departmentId: cs.id,
            },
        });

        const student = await prisma.student.create({
            data: {
                userId: user.id,
                studentId: s.studentId,
                semester: s.semester,
                year: s.year,
                gpa: s.gpa,
                overallAttendance: s.attendance,
            },
            include: { user: true },
        });

        students.push(student);

        await prisma.aIRecommendation.create({
            data: {
                userId: user.id,
                title: "Prioritize Mathematics Unit 3",
                description: "Focus on core concepts and solve 5 practice problems this week.",
                priority: RecommendationPriority.HIGH,
                subject: "Mathematics",
                reason: "Recent exam score and attendance trend indicate decline.",
                action: "Complete guided revision and mock quiz.",
                estimatedTime: "45 min/day for 7 days",
            },
        });

        const score = idx === 0 ? 47 : 30 + (idx % 6) * 9;
        const level =
            score <= 25
                ? RiskLevel.LOW
                : score <= 50
                    ? RiskLevel.MODERATE
                    : score <= 75
                        ? RiskLevel.HIGH
                        : RiskLevel.CRITICAL;

        await prisma.academicRisk.create({
            data: {
                userId: user.id,
                score,
                level,
                attendanceRisk: 28,
                assignmentRisk: 21,
                examRisk: 31,
                gpaTrendRisk: 20,
                reasons: {
                    attendance: s.attendance,
                    weakSubjects: ["Mathematics", "Physics"],
                    pendingAssignments: 2,
                },
                explanation:
                    "Mathematics performance requires attention because attendance and recent assessment performance have both declined.",
            },
        });

        await prisma.notification.createMany({
            data: [
                {
                    userId: user.id,
                    type: "ASSIGNMENT_DUE",
                    title: "Assignment due tomorrow",
                    message: "Implement Dijkstra's Algorithm is due tomorrow at 11:59 PM.",
                },
                {
                    userId: user.id,
                    type: "AI_RECOMMENDATION",
                    title: "New AI recommendation",
                    message: "Prioritize Mathematics Unit 3 this week.",
                },
            ],
        });
    }

    for (const student of students) {
        for (const course of courses.slice(0, 5)) {
            await prisma.enrollment.create({
                data: {
                    studentId: student.id,
                    courseId: course.id,
                    status: "ACTIVE",
                },
            });
        }
    }

    const assignment = await prisma.assignment.create({
        data: {
            courseId: courses[0].id,
            teacherId: teachers[0].id,
            title: "Implement Dijkstra's Algorithm",
            description: "Build shortest path solver with adjacency list.",
            instructions: "Submit code and complexity analysis report.",
            dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
            maxMarks: 100,
        },
    });

    await prisma.assignment.create({
        data: {
            courseId: courses[1].id,
            teacherId: teachers[1].id,
            title: "Linear Algebra Quiz Prep",
            description: "Prepare chapter-wise problem set.",
            instructions: "Upload PDF summary and solved worksheet.",
            dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5),
            maxMarks: 50,
        },
    });

    for (const [idx, student] of students.entries()) {
        await prisma.assignmentSubmission.create({
            data: {
                assignmentId: assignment.id,
                studentId: student.id,
                fileUrl: "/uploads/sample-assignment.pdf",
                fileName: "sample-assignment.pdf",
                fileType: "application/pdf",
                fileSize: 132405,
                submittedAt: idx % 2 === 0 ? new Date() : null,
                marks: idx % 2 === 0 ? 65 + (idx % 5) * 6 : null,
                feedback: idx % 2 === 0 ? "Good attempt, improve optimization." : null,
                status: idx % 2 === 0 ? "GRADED" : "PENDING",
            },
        });
    }

    const exam = await prisma.exam.create({
        data: {
            courseId: courses[1].id,
            teacherId: teachers[1].id,
            title: "Mathematics Midterm",
            date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
            startTime: "10:00",
            endTime: "12:00",
            room: "B-204",
            totalMarks: 100,
        },
    });

    for (const [idx, student] of students.entries()) {
        const marks = 54 + (idx % 9) * 4;
        await prisma.examResult.create({
            data: {
                examId: exam.id,
                studentId: student.id,
                marks,
                percentage: marks,
                grade: marks >= 85 ? "A" : marks >= 70 ? "B" : marks >= 55 ? "C" : "D",
            },
        });
    }

    const today = new Date();
    for (const student of students) {
        for (let i = 0; i < 30; i += 1) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            await prisma.attendance.create({
                data: {
                    studentId: student.id,
                    courseId: courses[i % 3].id,
                    date,
                    status: i % 7 === 0 ? "ABSENT" : i % 5 === 0 ? "LATE" : "PRESENT",
                    markedById: teachers[i % teachers.length].id,
                },
            });
        }

        await prisma.academicRecord.createMany({
            data: [
                {
                    studentId: student.id,
                    semester: student.semester - 1,
                    year: student.year,
                    gpa: Math.max(0, student.gpa - 0.3),
                    attendance: Math.max(0, student.overallAttendance - 4),
                    assignmentAvg: 68,
                    examAvg: 66,
                },
                {
                    studentId: student.id,
                    semester: student.semester,
                    year: student.year,
                    gpa: student.gpa,
                    attendance: student.overallAttendance,
                    assignmentAvg: 72,
                    examAvg: 69,
                },
            ],
        });

        await prisma.studyPlan.createMany({
            data: [
                {
                    studentId: student.id,
                    planDate: new Date(Date.now() + 1000 * 60 * 60 * 24),
                    subject: "Mathematics",
                    topic: "Unit 3 revision",
                    durationMinutes: 45,
                    priority: RecommendationPriority.HIGH,
                    task: "Solve 5 problems and review formulas.",
                },
                {
                    studentId: student.id,
                    planDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2),
                    subject: "Physics",
                    topic: "Practice problems",
                    durationMinutes: 45,
                    priority: RecommendationPriority.MEDIUM,
                    task: "Complete chapter practice set.",
                },
            ],
        });

        await prisma.aIInsight.create({
            data: {
                userId: student.userId,
                roleScope: Role.STUDENT,
                title: "Academic health snapshot",
                summary: "Performance is stable with a moderate risk in Mathematics.",
                payload: {
                    weakSubjects: ["Mathematics", "Physics"],
                    attendance: student.overallAttendance,
                    gpa: student.gpa,
                },
            },
        });
    }

    await prisma.aIInsight.create({
        data: {
            userId: teachers[0].userId,
            roleScope: Role.TEACHER,
            title: "Class risk overview",
            summary: "23% of students are at risk in graph traversal and math-heavy modules.",
            payload: {
                atRiskStudents: 7,
                weakTopic: "Graph Traversal",
                attendanceDropPercent: 8,
            },
        },
    });

    await prisma.aIInsight.create({
        data: {
            userId: adminUser.id,
            roleScope: Role.ADMIN,
            title: "Institution intelligence",
            summary: "Computer Science cohort improved by 9% while attendance dipped in weeks 8-10.",
            payload: {
                department: "Computer Science",
                performanceLiftPercent: 9,
                riskHotspot: "Mathematics",
            },
        },
    });

    console.log("Seed complete: demo users ready");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
