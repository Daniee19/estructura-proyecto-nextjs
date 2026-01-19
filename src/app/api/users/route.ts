//* CONTROLADOR PARA USUARIOS
// app/api/users/route.ts
// Importamos NextResponse para manejar las respuestas
import { NextResponse } from "next/server";
// Importamos las funciones del servicio de usuarios
import { createUser, getUsers } from "@/features/users/users.service";

export async function GET() {
    const users = await getUsers();
    return NextResponse.json(users);
}

export async function POST(req: Request) {
    const body = await req.json();
    const user = await createUser(body);

    return NextResponse.json(user, { status: 201 });
}