import Link from "next/link";
import { PageSectionScroller } from "./page";
import { ScissorsIcon, Sparkles } from "lucide-react";

interface QuickSearchCategory {
  title: string;
  search: string;
}

const categories: QuickSearchCategory[] = [
  { title: "Cabelo", search: "cabelo" },
  { title: "Barba", search: "barba" },
  { title: "Sobrancelha", search: "sobrancelha" },
  { title: "SPA", search: "spa" },
  { title: "Acabamento", search: "acabamento" },
  { title: "Hidratação", search: "hidratação" },
];

const QuickSearch = () => {
  return (
    <PageSectionScroller>
      {categories.map((cat) => (
        <Link
          key={cat.title}
          href={`/barbershops?search=${encodeURIComponent(cat.search)}`}
          className="border border-border bg-card hover:bg-muted/80 transition-all flex shrink-0 items-center justify-center gap-2.5 rounded-3xl px-4 py-2 text-card-foreground hover:border-[#235334]"
        >
          <ScissorsIcon className="size-4 text-[#235334]" />
          <span className="text-sm font-medium">{cat.title}</span>
        </Link>
      ))}
    </PageSectionScroller>
  );
};

export default QuickSearch;
