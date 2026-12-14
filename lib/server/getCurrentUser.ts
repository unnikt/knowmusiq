import "server-only";
import { cookies } from "next/headers";
import { getAuth } from "firebase-admin/auth";

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;

    if (!session) return null;

    try {
        const decoded = await getAuth().verifySessionCookie(
            session,
            true
        );

        console.log("Decoded session cookie:", decoded);

        return {
            uid: decoded.uid,
            email: decoded.email ?? null,
            name: decoded.name ?? null,
            picture: decoded.picture ?? null,
            claims: decoded.customClaims || {}

        };
    } catch {
        return null;
    }
}