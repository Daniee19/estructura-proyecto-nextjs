//* Uso este archivo para no escribir el api directamente en el cliente
//Esto es como un helper para las llamadas a la API relacionadas con la autenticación

/**
    ✔ Evita repetir api.post("/auth/login", ...)
    ✔ Centraliza las llamadas de autenticación
    ✔ Facilita cambios futuros
    ✔ Hace el código del UI más limpio
 */

// features/auth/auth.client.ts
import { api } from "@/lib/axios";

/**
 *  1. En page.tsx se llama a esta función login()
 *  (2). Esta función hace el api.post a /auth/login
 *  3. El route.ts recibe la petición y llama a loginUser() del servicio
 *  4. loginUser() hace la lógica real (db, validaciones, etc)
 */
export async function login(email: string, password: string) {
    await api.post("/auth/login", { email, password });
}
