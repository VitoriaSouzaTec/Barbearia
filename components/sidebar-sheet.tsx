"use client";

import { Button } from "./ui/button";
import { CalendarIcon, HomeIcon, LogInIcon, LogOutIcon } from "lucide-react";
import { SheetContent, SheetHeader, SheetTitle, SheetClose } from "./ui/sheet";
import Link from "next/link";
import { Avatar, AvatarImage } from "./ui/avatar";
import { useAuth } from "@/context/auth-context";

interface QuickSearchOption {
  title: string;
}

const quickSearchOptions: QuickSearchOption[] = [
  { title: "Cabelo" },
  { title: "Barba" },
  { title: "Acabamento" },
  { title: "Sobrancelha" },
  { title: "Massagem" },
  { title: "Hidratação" },
];

const SidebarSheet = () => {
  const { user, isLoggedIn, openLoginDialog, logout } = useAuth();

  return (
    <SheetContent className="overflow-y-auto">
      <SheetHeader>
        <SheetTitle className="text-left">Menu</SheetTitle>
      </SheetHeader>

      <div className="flex items-center justify-between gap-3 border-b border-solid py-5">
        {isLoggedIn && user ? (
          <div className="flex items-center gap-3 pl-2">
            <Avatar className="size-10">
              <AvatarImage src={user.image || "https://github.com/shadcn.png"} />
            </Avatar>
            <div>
              <p className="font-bold text-sm text-card-foreground">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between w-full gap-3">
            <h2 className="font-bold text-base sm:text-lg text-[#235334] pl-3">
              Olá, faça seu login!
            </h2>
            <Button size="icon" onClick={openLoginDialog} className="rounded-full bg-[#235334] text-white hover:bg-[#1d432a]">
              <LogInIcon className="size-4" />
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2 border-b border-solid py-5">
        <SheetClose asChild>
          <Button className="justify-start gap-2" variant="ghost" asChild>
            <Link href="/">
              <HomeIcon size={18} />
              Início
            </Link>
          </Button>
        </SheetClose>
        <SheetClose asChild>
          <Button className="justify-start gap-2" variant="ghost" asChild>
            <Link href="/bookings">
              <CalendarIcon size={18} />
              Agendamentos
            </Link>
          </Button>
        </SheetClose>
      </div>

      <div className="flex flex-col gap-2 border-b border-solid py-5">
        {quickSearchOptions.map((option) => (
          <SheetClose key={option.title} asChild>
            <Button className="justify-start gap-2" variant="ghost" asChild>
              <Link href={`/barbershops?search=${option.title}`}>
                {option.title}
              </Link>
            </Button>
          </SheetClose>
        ))}
      </div>

      {isLoggedIn && (
        <div className="flex flex-col gap-2 py-5">
          <Button onClick={logout} variant="ghost" className="justify-start gap-2 text-destructive hover:bg-destructive/10">
            <LogOutIcon size={18} />
            Sair da conta
          </Button>
        </div>
      )}
    </SheetContent>
  );
};

export default SidebarSheet;
