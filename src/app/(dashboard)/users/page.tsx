//app/(dashboard)/users/page.tsx

import { api } from "@/lib/axios";

export default async function UsersPage() {
    const {data: users} = await api.get('/users');
    return (
        <>
            <ul>
                {users.map((u: any) => (
                    <li key={u.id}>{u.name} - {u.email}</li>
                ))}
            </ul>
        </>
    )
}