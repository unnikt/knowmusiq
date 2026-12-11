
import ClientWrap from "@/components/ClientWrap";
import TagForm from "@/components/TagForm";
import YouTubePlayer from "@/components/YTPlayer";
import { getVideoData } from "@/lib/database/getVideoData";

interface PageProps {
    searchParams: Promise<{
        v?: string;
    }>;
}
export default async function TagVideoPage({ searchParams }: PageProps) {


    const params = await searchParams;
    const videoId = params.v;
    const video = videoId ? await getVideoData(videoId) : null;

    return (
        <ClientWrap>
            <div className="wrapper">
                <div className="w-full max-w-200 aspect-video">

                    <YouTubePlayer key={videoId} videoId={videoId} />
                    {video && (
                        <div className="p-2">
                            <h2 className="text-md font-semibold ">{video.title}</h2>
                            {video.description && <p className="mb-6">{video.description}</p>}
                        </div>
                    )}
                </div>

                <TagForm vid={videoId} />
            </div>
        </ClientWrap>
    );
}
