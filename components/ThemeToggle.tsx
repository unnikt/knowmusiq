"use client";
import { MoonIcon } from "@heroicons/react/20/solid";
import { SunIcon } from "@heroicons/react/20/solid";
import { useEffect, useState } from "react";

interface Props {
    onClick?: () => void;
}
export default function ThemeToggle({ onClick }: Props) {
    const [dark, setDark] = useState<boolean | null>(null);

    // Load saved theme OR fallback to DOM state
    useEffect(() => {
        const saved = localStorage.getItem("theme");

        if (saved === "dark") {
            document.documentElement.classList.remove("light");
            document.documentElement.classList.add("dark");
            setDark(true);
            return;
        }

        if ((saved === "light") || (saved === null)) {
            document.documentElement.classList.remove("dark");
            document.documentElement.classList.add("light");
            setDark(false);
            return;
        }

        // No saved theme → sync with DOM (your original logic)
        // const isDark = document.documentElement.classList.contains("dark");
        // setDark(true); // default to dark if no preference
    }, []);

    // // Apply theme + persist
    // useEffect(() => {
    //     if (dark === null) return;
    //     document.documentElement.classList.toggle("dark", dark);
    //     localStorage.setItem("theme", dark ? "dark" : "light");
    // }, [dark]);

    if (dark === null) return null; // avoid hydration mismatch


    function handleClick() {
        localStorage.setItem("theme", !dark ? "dark" : "light");
        const saved = localStorage.getItem("theme");
        setDark(saved === "dark");
        if (saved) {
            document.documentElement.classList.toggle("dark", saved === "dark");
        }

        onClick?.();
    }


    return (
        <div className="flex gap-2 items-center">
            <button
                type="button"
                role="switch"
                aria-checked={dark}
                aria-label="Dark mode"
                onClick={handleClick}
                className={`relative flex h-7 w-14 items-center rounded-full p-1 transition-colors duration-300 
                    ${dark ? "bg-blue-600" : "bg-gray-400"
                    }`}
            >
                <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${dark ? "translate-x-7" : "translate-x-0"
                        }`}
                >
                    {dark ? (
                        <MoonIcon className="h-4 w-4 text-blue-600" />
                    ) : (
                        <SunIcon className="h-4 w-4 text-yellow-500" />
                    )}
                </span>
            </button>
        </div>

    );
}
