"use server";
import { cache } from 'react';
import { getKnowmusiqAdminDB } from '../server/knowmusiqAdmin';
import { Video } from '@/types/video';

export const getVideoData = cache(async (videoId: string) => {
    const doc = await (await getKnowmusiqAdminDB()).collection('videos').doc(videoId).get();
    return doc.exists ? { ...doc.data() as Video } : null;
});
