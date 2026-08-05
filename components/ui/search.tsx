"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { SearchIcon, MapPin, Scissors } from "lucide-react";
import { Button } from "./button";
import { Input } from "./input";
import { BarbershopWithServices } from "@/bot-service";
import { getBotBarbershops } from "@/bot-service/actions/booking";

interface SearchProps {
  initialSearch?: string;
}

const Search = ({ initialSearch = "" }: SearchProps) => {
  const [query, setQuery] = useState(initialSearch);
  const [barbershops, setBarbershops] = useState<BarbershopWithServices[]>([]);
  const [filteredResults, setFilteredResults] = useState<BarbershopWithServices[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  // Fetch all barbershops once for client-side instant filtering
  useEffect(() => {
    getBotBarbershops().then((data) => {
      setBarbershops(data as BarbershopWithServices[]);
    });
  }, []);

  // Filter results when query changes
  useEffect(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      setFilteredResults([]);
      setIsOpen(false);
      return;
    }

    const matched = barbershops.filter((b) => {
      const matchName = b.name.toLowerCase().includes(trimmed);
      const matchAddress = b.address.toLowerCase().includes(trimmed);
      const matchService = b.services.some((s) =>
        s.name.toLowerCase().includes(trimmed)
      );
      return matchName || matchAddress || matchService;
    });

    setFilteredResults(matched);
    setIsOpen(true);
  }, [query, barbershops]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setIsOpen(false);
    router.push(`/barbershops?search=${encodeURIComponent(query.trim())}`);
  };

  const handleSelectBarbershop = (id: string) => {
    setIsOpen(false);
    router.push(`/barbershops/${id}`);
  };

  return (
    <div ref={searchRef} className="relative w-full">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim() && setIsOpen(true)}
          className="border-border rounded-full flex-1 bg-card px-4"
          placeholder="Pesquise serviços ou barbearias..."
        />
        <Button type="submit" className="h-10 w-10 rounded-full bg-[#235334] text-white hover:bg-[#1d432a]">
          <SearchIcon className="size-4" />
        </Button>
      </form>

      {/* Floating Dropdown Results */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-2 rounded-2xl border border-border bg-card shadow-2xl p-2 max-h-80 overflow-y-auto">
          {filteredResults.length === 0 ? (
            <div className="p-4 text-center text-xs text-muted-foreground">
              Nenhuma barbearia ou serviço encontrado para &quot;{query}&quot;
            </div>
          ) : (
            <div className="space-y-1">
              <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Barbearias Encontradas ({filteredResults.length})
              </p>
              {filteredResults.map((barbershop) => (
                <div
                  key={barbershop.id}
                  onClick={() => handleSelectBarbershop(barbershop.id)}
                  className="flex items-center gap-3 rounded-xl p-2 cursor-pointer transition-all hover:bg-muted/60"
                >
                  {/* Image */}
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={barbershop.imageUrl}
                      alt={barbershop.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-card-foreground truncate">
                      {barbershop.name}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground truncate">
                      <MapPin className="size-3 text-[#235334] shrink-0" />
                      {barbershop.address}
                    </p>
                    {barbershop.services.length > 0 && (
                      <p className="flex items-center gap-1 text-[11px] text-[#235334] font-medium mt-0.5 truncate">
                        <Scissors className="size-3 shrink-0" />
                        {barbershop.services.map((s) => s.name).join(", ")}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              <div
                onClick={handleSubmit}
                className="mt-2 border-t border-border pt-2 px-3 py-2 text-center text-xs font-bold text-[#235334] cursor-pointer hover:underline"
              >
                Ver todos os resultados para &quot;{query}&quot; &rarr;
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Search;