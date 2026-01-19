//* features/users/users.service.ts es el archivo que se encarga de hablar del backend sobre los usuarios

// features/users/users.service.ts
// import { api } from "@/lib/axios";
import { db } from "@/lib/db";
import { User, CreateUserDTO } from "./users.types";

export async function getUsers(): Promise<User[]> {
    return db.user.findMany();
}

export async function getUserById(id: string): Promise<User> {
    return db.user.findUnique({
        where: { id }
    });
}

export async function createUser(payload: CreateUserDTO): Promise<User> {
    if(!payload.name || !payload.email) {
        throw new Error("Name and email are required");
    }

    return db.user.create({
        data: payload
    });
}
