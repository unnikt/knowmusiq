export interface Video {
    videoId: string;            // Firestore doc ID
    movi?: string;
    year?: number;
    lang?: string;     // link to Language.name
    title?: string;
    description?: string;
    comp?: string;
    sing?: string;
    raga?: string;
    tala?: string;
    krit?: string;
    user?: string;          // user who added the video
    updatedAt?: number;        // timestamp of last update
}
