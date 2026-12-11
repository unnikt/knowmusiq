// lib/server/getRagas.ts

import "server-only";
import { getKnowmusiqAdminDB } from "@/lib/server/knowmusiqAdmin";

export async function getVideo(videoId: string) {
    const db = await getKnowmusiqAdminDB();

    const snap = await db
        .collection("videos")
        .where("videoId", "==", videoId)
        .limit(1)
        .get();

    if (snap.empty) {
        console.log(`No video found for videoId: ${videoId}`);
        return null;
    }
    return snap.docs[0].data();
}