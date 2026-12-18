"use client";

import ClientWrap from "@/components/ClientWrap";
import { auth } from "@/lib/client/firebaseKM.client";
import { signOut } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignOutButton() {
    const router = useRouter();

    const handleSignOut = async () => {
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
            });

            if (!response.ok) {
                throw new Error("Failed to clear server session");
            }

            await signOut(auth);

            router.replace("/");
            router.refresh();
        } catch (error) {
            console.error("Sign-out failed:", error);
        }
    };
    return (
        <ClientWrap >
            <div className="card">
                <h4 className="font-semibold text-lg">Do you want to sign out?</h4>

                <div className="flex bg-(--surface)  p-2 gap-4 w-fit rounded ">
                    <Link href="/auth/signin" className="link">
                        No, take me back
                    </Link>
                    |
                    <button
                        className="link text-red-600!"
                        onClick={handleSignOut}>
                        Yes, sign out!
                    </button>

                </div>
            </div>
        </ClientWrap>
    );
}
