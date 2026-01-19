// prisma.config.ts
/**
 * Tú defines las tablas en schema.prisma
 * Tú defines la conexión en el código
 */
import { defineConfig } from "prisma/config";

export default defineConfig({
    migrations: {
        path: "prisma/migrations",
    },
    schema: "prisma/schema.prisma",
});
