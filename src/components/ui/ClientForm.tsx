"use client";

import { api } from "@/lib/axios";

export function CreateUserForm() {
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    await api.post("/users", {
      name: formData.get("name"),
      email: formData.get("email"),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" />
      <input name="email" />
      <button>Crear</button>
    </form>
  );
}