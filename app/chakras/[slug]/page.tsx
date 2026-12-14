import ClientWrap from "@/components/ClientWrap";
import ItemList from "@/components/ItemList";
// import { useRouter } from "next/navigation";
import DropDownMenu from "@/components/MenuDrop";
import { deSlug } from "@/lib/string/deSlugify";
import { malayalam } from "@/app/ui/fonts";
import { getRagas } from "@/lib/database/getRagas";
import ChakraList from "@/components/ChakraList";

export default async function ChakraPage({ params }: { params: { slug: string } }) {
    const { slug } = await params; // "Indu%20Madhyama" or "Agni" or "Veda"
    const currentPage = decodeURIComponent(slug).split(" ")[0];
    const items = await getRagas(`${currentPage} Chakra`);
    return (
        <ClientWrap >
            <ChakraList title={deSlug(currentPage)} />
            <ItemList items={items} title="" className="py-1!" />
            <p className={`${malayalam.className}`}></p>
        </ClientWrap>
    );
}
