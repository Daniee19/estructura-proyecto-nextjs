/**
 * Arquitectura correcta
    UI (page.tsx / components)
      ↓ axios (HTTP)
    API route (route.ts) ← controller
      ↓
    Service (lógica)
      ↓
    DB (Prisma)

 */
"use client"
export default function Home() {
  return (
    <>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of the application.</p>
      <div className="bg-white text-black p-4 border-red-4 flex flex-col gap-4">
        <button className="btn p-3 bg-red-300">Consultar info de Keiko</button> <br />
        <button className="btn p-3 bg-blue-500">Consultar info de César Acuña</button>
      </div>
    </>
  );
}
