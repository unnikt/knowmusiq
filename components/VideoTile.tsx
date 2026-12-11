// src/components/YouTubeVideoTile.tsx
"use client";
import { toCamelCase } from "../lib/string/camelcase";
import Image from "next/image";
import Link from "next/link";
import TagsTray from "./TagsTray";
import { useUser } from "@/context/UserContext";

interface videoTileProps {
    video: any;
    url: string;
    target: string;
    link: string;
    width: string;
    enableEdit?: boolean;
}
export default function VideoTile({ video, url, target = "_self", link = "raga", width = "", enableEdit = false }: videoTileProps) {
    const { user, verifying } = useUser();

    const thumbnail = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

    const links = link.split("|").map(l => l.trim());
    const urls = links.map(l =>
        video[l] ? ["comp", "sing", "lyri"].includes(l) ? `/persons/${video[l]}` : l == "movi" ? `/movie/${video[l]}` : `/raga/${video[l]}` : null);

    return (
        <div className={` card ${width} p-0! relative group hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out`}>
            <Link
                href={url}
                target={target}
                className="group block overflow-hidden"
            >
                <div className="relative aspect-video">
                    <Image
                        src={thumbnail}
                        alt={video.title ?? ""}
                        fill
                        sizes="(max-width: 768px) 50vw sm:100vw, 400px"
                        className="object-cover rounded-t-lg"
                    />
                </div>

                <div className="min-w-0 p-1">
                    <p className="font-semibold line-clamp-1">
                        {toCamelCase(video.title)}
                    </p>
                </div>
            </Link>
            <TagsTray video={video} />
            {enableEdit && user?.email && (
                <Link
                    href={`/videos/tag?v=${video.id}`}
                    className="absolute bottom-2 right-2   p-0 hover:bg-opacity-75"
                >
                    <span className="material-symbols-outlined">settings</span>
                </Link>
            )}
        </div>
    );
}