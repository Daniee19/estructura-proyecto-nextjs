import { loginUser } from "@/features/auth/auth.server";
import { NextResponse } from "next/server";

/**
 *  1. En page.tsx se llama a esta función login()
 *  2. Esta función hace el api.post a /auth/login
 *  (3). El route.ts recibe la petición y llama a loginUser() del servicio
 *  4. loginUser() hace la lógica real (db, validaciones, etc)
 */

export async function POST(req: Request) {
    const body = await req.json();

    //Función de login del servicio de auth
    try {
        const user = await loginUser({ email: body.email, password: body.password });

        return NextResponse.json(
            {
                user: { user }
            },
            {
                headers: {
                    "Set-Cookie": "token=valid; HttpOnly; Path=/",
                },
            });
    } catch (error) {

        return NextResponse.json(
            { message: "Invalid credentials" + error },
            { status: 401 }
        );
    }
}