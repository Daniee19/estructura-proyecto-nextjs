/**
 * features/
    └─ auth/
        ├─ auth.client.ts   ← axios (frontend)
        ├─ auth.server.ts   ← db, lógica real (backend)
        ├─ auth.types.ts  ← tipos compartidos
 */

/**
 *  1. En page.tsx se llama a esta función login()
 *  2. Esta función hace el api.post a /auth/login
 *  3. El route.ts recibe la petición y llama a loginUser() del servicio
 *  (4). loginUser() hace la lógica real (db, validaciones, etc)
 */

import { db } from "@/lib/db";
import { LoginDTO } from "./auth.types";

export async function loginUser(payload: LoginDTO): Promise<LoginDTO[]> {

    const {email , password} = payload;

    if (!email || !password) {
        throw new Error("Email and password are required");
    }

    // Lógica de autenticación (simulada)
    const user = await db.user.findUnique({
        where: { email }
    });

    if (!user) {
        throw new Error("User not found");
    }

    // ⚠️ Ejemplo simple (en real usar bcrypt)
    if (user.password !== password) {
        throw new Error("Invalid credentials");
    }

    return user;
}
