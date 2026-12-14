// lib/server/getRagas.ts

import "server-only";
import { getKnowmusiqAdminDB } from "@/lib/server/knowmusiqAdmin";

export async function getRagas(parent: string) {
    const db = await getKnowmusiqAdminDB();

    const snap = await db
        .collection("ragas")
        .where("parent", "==", parent)
        .orderBy("rid")
        .get();

    return snap.docs.map((doc) => ({
        label: `${doc.data().rid} - ${doc.data().name}`,
        href: `/raga/${doc.data().slug}`,
    }));
}