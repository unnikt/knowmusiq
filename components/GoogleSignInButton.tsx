"use client";

import { auth, googleProvider } from "@/lib/client/firebaseKM.client";
import { signInWithPopup } from "firebase/auth";
import Image from "next/image";
import { useState } from "react";

interface Props {
    ret?: string;
}
export default function GoogleSignInButton({ ret }: Props) {
    const [loading, setLoading] = useState(false);

    async function handleGoogleSignIn() {
        setLoading(true);
        try {
            const cred = await signInWithPopup(auth, googleProvider);

            // 2️⃣ Get ID token from Firebase client user
            const idToken = await cred.user.getIdToken();

            // 3️⃣ Send ID token to server to create session cookie
            const response = await fetch("/api/auth/session", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ idToken }),
            });
            if (!response.ok) {
                throw new Error(`Failed to create session: ${response.statusText}`);
            }
            console.log("Session creation response:", await response.json());
            // 4️⃣ Redirect
            window.location.href = ret ? ret : "/user";
        } catch (err) {
            console.error("Google sign-in error:", err);
        } finally {
            setLoading(false);
        }
    }

    return (
        <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="flex items-center justify-center gap-3 w-full border border-gray-300 bg-white text-gray-700 py-2 px-4 rounded-md hover:bg-gray-50 transition"
            style={{
                fontFamily: "Roboto, sans-serif",
                fontWeight: 500,
            }}
        >
            <Image
                src="/google-logo.svg"
                alt="Google logo"
                width={18}
                height={18}
            />
            {loading ? "Signing in…" : "Sign in with Google"}
        </button>
    );
}
