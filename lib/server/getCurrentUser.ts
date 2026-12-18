import "server-only";
import { cookies } from "next/headers";
import { getKnowmusiqAdminAuth } from "@/lib/server/knowmusiqAdmin";

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const session = cookieStore.get("__session")?.value;

    if (!session) {
        console.log("SESSION COOKIE NOT FOUND");
        return null;
    }

    try {

        const adminAuth = await getKnowmusiqAdminAuth();

        // First verify without revocation checking
        const decoded = await adminAuth.verifySessionCookie(
            session,
            false
        );

        return {
            uid: decoded.uid,
            email: decoded.email ?? null,
            name: decoded.name ?? null,
            picture: decoded.picture ?? null,
            claims: decoded,
        };
    } catch (error) {
        console.error("SESSION VERIFICATION ERROR:", error);
        return null;
    }
}