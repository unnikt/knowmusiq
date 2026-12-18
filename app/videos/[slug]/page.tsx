// app/videos/[slug]/page.tsx
import { getVideoData } from '@/lib/database/getVideoData';

// export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
//     const { slug } = await params;
//     const data = await getVideoData(slug);

//     if (!data) {
//         return {
//             title: "Raga not found",
//             description: "The requested raga could not be found.",
//         };
//     }

//     const description = `Check out this song in ${data.raga}`;

//     return {
//         title: data.title,
//         description,
//         openGraph: {
//             title: data.title,
//             description,
//             url: `https://musiq-me.com/videos/${slug}`,
//             type: "article",
//             images: [
//                 {
//                     url: data.img,
//                     width: 640,
//                     height: 480,
//                     alt: `${data.title} raga OG image`,
//                 },
//                 {
//                     url: 'https://musiq-me.com/default-og-new.png',
//                     width: 1200,
//                     height: 630,
//                 }
//             ]
//         },
//         twitter: {
//             card: "summary_large_image",
//             title: data.title,
//             description,
//             images: [`https://img.youtube.com/vi/${slug}/sddefault.jpg`]
//         }
//     };
// }

import ClientWrap from "@/components/ClientWrap";
import VideoTile from '@/components/VideoTile';
import TagForm from '@/components/TagForm';
import YouTubePlayer from '@/components/YTPlayer';
import TagsTray from '@/components/TagsTray';
import { getCurrentUser } from '@/lib/server/getCurrentUser';
import Link from 'next/link';
import SignOutButton from '@/app/auth/signout/page';
import SignInButton from '@/components/SignInButton';

// export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
export default async function VideoPage({ params }: { params: { slug: string } }) {
    const { slug } = await params;
    const data = await getVideoData(slug);

    if (!data)
        return (
            <ClientWrap>
                <div className="card">
                    <p>Video not found!</p>
                </div>
            </ClientWrap>
        )

    const video = { id: data.videoId, ...data };
    const user = await getCurrentUser(); // Assuming you have a function to get the current user

    return (
        <ClientWrap >
            <div className="flex flex-col gap-4 sm:max-w-3xl sm:mx-80">
                <YouTubePlayer videoId={video.videoId} />
                {user ?
                    <TagForm vid={video.videoId} vData={video} /> :
                    <div className="card">
                        <TagsTray video={video} />
                        <SignInButton title="Sign In to edit Tags" />
                    </div>}
            </div>
        </ClientWrap>
    );
}
