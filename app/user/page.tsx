"use server"
import AccountPage from "@/components/Account";
import ClientWrap from "@/components/ClientWrap";
import { Rights } from "@/lib/const/Rights";
import { getCurrentUser } from "@/lib/server/getCurrentUser";
import { toCamelCase } from "@/lib/string/camelcase";
import Link from "next/link";

export default async function UserPage() {

    // const user = await getCurrentUser();

    // const links = [
    //     { label: "My uploads", href: "/user/videos" },
    //     { label: "My favourites", href: "/user/favourites" },
    // ]


    return (
        //     <ClientWrap>
        //         <div className="card bg-(--surface) rounded-lg ">
        //             {user && (
        //                 <div>
        //                     <h2 className="subtitle border-b-my-secondary border-b py-2">{toCamelCase(user.name)}</h2>

        //                     {Rights.map(r => user?.claims[r] && (
        //                         <span
        //                             className="bg-(--surface) p-1 m-1 rounded  text-sm  inline-block"
        //                             key={r}>
        //                             {toCamelCase(r)}
        //                         </span>
        //                     ))}

        //                     {links.map(l => <Link
        //                         key={l.label}
        //                         href={l.href}
        //                         className="block p-2 hover:bg-(--surface2) rounded text-(--primary)"
        //                     >
        //                         {l.label}
        //                     </Link>)}
        //                     <div className="flex py-4 border-t  border-t-my-secondary">
        //                         <Link
        //                             href={"/auth/signout"}
        //                             className=" btn">
        //                             Sign out
        //                         </Link>
        //                     </div>

        //                 </div>

        //             )}
        //         </div>
        //     </ClientWrap>

        <AccountPage />

    )
}