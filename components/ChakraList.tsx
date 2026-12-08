"use client";
import { useRouter } from "next/navigation";
interface ChakraListProps {
    title?: string;
}
export default function ChakraList({ title }: ChakraListProps) {
    const router = useRouter();
    const Chakras = ["Indu", "Netra", "Agni", "Veda", "Bana", "Rutu", "Rishi", "Vasu", "Brahma", "Disi", "Rudra", "Aditya"];
    function handleClick(p) {
        router.push(`/chakras/${p} Chakra`);
    }

    return (
        <div className="card py-0!">
            <select
                defaultValue={title}
                className="py-2 font-bold outline-0 "
                onChange={(e) => handleClick(e.target.value)}
            >
                {Chakras.map((chakra, index) => (
                    <option key={index} value={chakra} >
                        {index + 1}. {chakra}
                    </option>
                ))}
            </select>
        </div>
    );
}
