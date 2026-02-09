import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/students/[id] - Show a student
export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    const id = parseInt(params.id);
    if (isNaN(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    try {
        const student = await prisma.student.findUnique({
            where: { id },
        });
        if (!student) return NextResponse.json({ error: "Student not found" }, { status: 404 });
        return NextResponse.json(student);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch student" }, { status: 500 });
    }
}

// PUT /api/students/[id] - Edit a student
export async function PUT(
    request: Request,
    { params }: { params: { id: string } }
) {
    const id = parseInt(params.id);
    if (isNaN(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    try {
        const body = await request.json();
        const { studentId, firstName, lastName, email } = body;

        const student = await prisma.student.update({
            where: { id },
            data: { studentId, firstName, lastName, email },
        });
        return NextResponse.json(student);
    } catch (error) {
        return NextResponse.json({ error: "Failed to update student" }, { status: 500 });
    }
}

// DELETE /api/students/[id] - Delete a student
export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    const id = parseInt(params.id);
    if (isNaN(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

    try {
        await prisma.student.delete({
            where: { id },
        });
        return NextResponse.json({ message: "Student deleted" });
    } catch (error) {
        return NextResponse.json({ error: "Failed to delete student" }, { status: 500 });
    }
}
