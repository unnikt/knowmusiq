"use client";
import { useState } from "react";
import Modal from "./Modal";
import AddMovie from "./AddMovie";
import { TagLabel, Tags } from "@/lib/const/Tags";
import AddPerson from "./AddPerson";

interface Props {
    open?: boolean;
    hideicon?: boolean;
    hidelabel?: boolean;
    label?: string;
    icon?: string;
    tag: string;
    pValue: string;
    className?: string;
    onSelect?: (str: string) => void;
}
export default function TagPicker({ open: initialOpen, hideicon = true, hidelabel = true, label, icon, tag = "All", pValue, className, onSelect }: Props) {
    const [open, setOpen] = useState(initialOpen);
    const [suggestions, setSuggestions] = useState<any[]>([]);
    const [message, setMessage] = useState("");

    const [tags, setTags] = useState<any[]>([]);
    const [selectedTag, setSelectedTag] = useState(tag == "All" ? "raga" : tag);
    const Tabs = tag == "All" ? ["Raga","Composers", "Singers", "Lyricists",  "Movie", "Language"] : [TagLabel(tag)];

    const [shwAddMovie, setShwAddMovie] = useState(false);
    const [shwAddPerson, setShwAddPerson] = useState(false);

    async function handleInput(value: string) {
        if (value.trim().length < 3) {
            setSuggestions([]);
            return;
        }

        // Check if we already have tags for this field
        const values = tags.filter(t => t.key === selectedTag && t.name.toLowerCase().includes(value.toLowerCase()));
        if (values.length > 0) {
            setSuggestions(values);
            return;
        }

        // If not, fetch from API
        try {
            setMessage("Loading ...");
            console.log("Fetching tags for", selectedTag, "with value", value);
            const res = await fetch(`/api/tags?key=${selectedTag}&value=${value}`);
            const data = await res.json();
            const values = data.values.map((v: any) => { return { name: v.name, slug: v.slug, key: selectedTag } })

            // save fetched tags to cache
            setTags(prev => [...prev, ...values]);

            // Filter suggestions based on input value
            setSuggestions(values || []);
            setMessage("");

        }
        catch (err) {
            console.error("Error fetching suggestions:", err);
            setMessage("Error fetching suggestions");
            return;
        }

    }

    return (
        <div>
            <button
                className={`flex items-center  ${className}`}
                onClick={() => setOpen(true)}>
                {!hidelabel && <span>{label}</span>}
                {!hideicon && <span className="material-symbols-outlined">{icon || "search"}</span>}
            </button>
            <Modal title={"Search "} onClose={() => { setOpen(false); setSuggestions([]); }} isOpen={open} >
                <div className="card">
                    <div className="flex gap-2  flex-wrap items-center mb-2">
                        {Tabs.map((t, i) => (
                            <button
                                key={i}
                                className={`px-3 py-1 rounded ${selectedTag === t.toLowerCase().slice(0, 4) ? "bg-(--primary) text-white" : "bg-(--surface) text-(--primary)"} `}
                                onClick={() => {
                                    setSelectedTag(t.toLowerCase().slice(0, 4));
                                }}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    <input type="text" placeholder="Search..."
                        onKeyUp={(e) => handleInput(e.currentTarget.value)}
                        defaultValue={pValue}
                    />

                    {message && <p>{message}</p>}

                    {suggestions.length > 0 && (
                        <div className="flex flex-col gap-2 max-h-60 overflow-y-auto">
                            {suggestions.map((s, i) => (
                                <div
                                    key={i}
                                    className="px-3 py-1 text-(--primary) hover:text-my-hilite cursor-pointer"
                                    onClick={() => {
                                        onSelect?.(s.name);
                                        setOpen(false);
                                    }}
                                >
                                    {s.name}
                                </div>
                            ))}
                        </div>
                    )}
                    {suggestions.length === 0 && !message && (
                        <div>
                            {tag == "movi" &&
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500">Add a new movie</span>
                                    <span className="material-symbols-outlined cursor-pointer" onClick={() => setShwAddMovie(true)}>
                                        add
                                    </span>
                                </div>
                            }
                            {(tag == "comp" || tag == "sing" || tag == "lyri") &&
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-500">Add a new {TagLabel(tag)}</span>
                                    <span className="material-symbols-outlined cursor-pointer" onClick={() => setShwAddPerson(true)}>
                                        add
                                    </span>
                                </div>
                            }

                        </div>
                    )}
                </div>
                <AddPerson open={shwAddPerson} onCancel={() => setShwAddPerson(false)} />
            </Modal>

            <AddMovie open={shwAddMovie} onCancel={() => setShwAddMovie(false)} />
        </div>
    )

}