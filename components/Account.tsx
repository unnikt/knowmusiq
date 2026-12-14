"use client"

import { useUser } from "@/hooks/useUser";
import ClientWrap from "./ClientWrap"
import { toCamelCase } from "@/lib/string/camelcase";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ItemList from "./ItemList";
import { useEffect } from "react";

export default function AccountPage() {
    const { user, rights, loading } = useUser();
    const router = useRouter();
    const links = [
        { label: "My uploads", href: "/user/videos" },
        { label: "My favourites", href: "/user/favourites" },
    ]
    const itmRights = rights.map(r => ({ label: toCamelCase(r), href: "" }))

    useEffect(() => {
        if (!loading && !user) {
            router.push("/auth/signin");
        }
    }, [loading, user, router]);

    if (loading) {
        return <ClientWrap><div>Loading…</div></ClientWrap>;
    }

    if (!user) {
        // While redirecting, render nothing
        return <ClientWrap>null</ClientWrap>;
        ;
    }

    return (
        <ClientWrap>
            <div className="card bg-(--surface) rounded-lg ">
                {loading && <p className="p-2">{loading}</p>}
                {user && (
                    <div>
                        <h2 className="subtitle border-b-my-secondary border-b py-2">{toCamelCase(user.displayName)}</h2>

                        {itmRights.map(r => <span
                            className="bg-(--surface) p-1 m-1 rounded  text-sm  inline-block"
                            key={r.label}>{r.label}</span>)}

                        {links.map(l => <Link
                            key={l.label}
                            href={l.href}
                            className="block p-2 hover:bg-(--surface2) rounded text-(--primary)"
                        >
                            {l.label}
                        </Link>)}
                        <div className="flex py-4 border-t  border-t-my-secondary">
                            <Link
                                href={"/auth/signout"}
                                className=" btn">
                                Sign out
                            </Link>
                        </div>

                    </div>

                )}
            </div>
        </ClientWrap>
    )
}