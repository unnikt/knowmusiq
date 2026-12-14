"use server"
import AccountPage from "@/components/Account";
import { getCurrentUser } from "@/lib/server/getCurrentUser";
import { toCamelCase } from "@/lib/string/camelcase";
import Link from "next/link";

export default async function UserPage() {
    const user = await getCurrentUser();
    const rights = user?.claims?.rights || [];
    console.log("UserPage user:", user);

    return (
        <div>

            <AccountPage />
            {/* <h2 className="subtitle border-b-my-secondary border-b py-2">{toCamelCase(user.name)}</h2> */}


        </div>
    )
}