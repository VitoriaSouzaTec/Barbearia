import Link from "next/link";
import { PageSectionContent, PageSectionTitle, PageSectionScroller } from "./page";
import { ScissorsIcon } from "lucide-react";


const QuickSearch = () => {
    
    return <PageSectionScroller>
       
        <Link href="/barbershop?search=corte" 
        className="border-border bg-muted flex shrink-0 items-center justify-content gap-3 rounded-3xl px-4 py-2">

        <ScissorsIcon  className="size-4"/>

        <span className=" text-card-foreground text-sm font-medium ">Cabelo</span>
        </Link>
        {/* link 2 */}
         <Link href="/barbershop?search=corte" 
        className="border-border bg-muted flex shrink-0 items-center justify-content gap-3 rounded-3xl px-4 py-2">

        <ScissorsIcon  className="size-4"/>

        <span className=" text-card-foreground text-sm font-medium ">Barba</span>
        </Link>
        {/* link 3 */}
         <Link href="/barbershop?search=corte" 
        className="border-border bg-muted flex shrink-0 items-center justify-content gap-3 rounded-3xl px-4 py-2">

        <ScissorsIcon  className="size-4"/>

        <span className=" text-card-foreground text-sm font-medium ">Sobrancelha</span>
        </Link>
        {/* link 4 */}
         <Link href="/barbershop?search=corte" 
        className="border-border bg-muted flex shrink-0 items-center justify-content gap-3 rounded-3xl px-4 py-2">

        <ScissorsIcon  className="size-4"/>

        <span className=" text-card-foreground text-sm font-medium ">SPA</span>
        </Link>
        {/* link 5 */}
         <Link href="/barbershop?search=corte" 
        className="border-border bg-muted flex shrink-0 items-center justify-content gap-3 rounded-3xl px-4 py-2">

        <ScissorsIcon  className="size-4"/>

        <span className=" text-card-foreground text-sm font-medium ">Acabamento</span>
        </Link>
        {/* link 6 */}
         <Link href="/barbershop?search=corte" 
        className="border-border bg-muted flex shrink-0 items-center justify-content gap-3 rounded-3xl px-4 py-2">

        <ScissorsIcon  className="size-4"/>

        <span className=" text-card-foreground text-sm font-medium ">Tintura</span>
        </Link>
    </PageSectionScroller>
};

export default QuickSearch;
