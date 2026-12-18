"use server"
import AccountPage from "@/components/Account";
import { getCurrentUser } from "@/lib/server/getCurrentUser";
import { toCamelCase } from "@/lib/string/camelcase";
import Link from "next/link";

export default async function UserPage() {

    return (

        <AccountPage />

    )
}