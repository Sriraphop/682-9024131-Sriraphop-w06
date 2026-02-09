import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/students - List all students or search by ID/Name
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");

    try {
        const students = await prisma.student.findMany({
            where: search
                ? {
                    OR: [
                        { studentId: { contains: search } },
                        { firstName: { contains: search } },
                        { lastName: { contains: search } },
                    ],
                }
                : {},
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(students);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 });
    }
}

// POST /api/students - Add a new student
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { studentId, firstName, lastName, email } = body;

        if (!studentId || !firstName || !lastName) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const student = await prisma.student.create({
            data: { studentId, firstName, lastName, email },
        });
        return NextResponse.json(student, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create student" }, { status: 500 });
    }
}
