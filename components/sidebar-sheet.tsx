"use client"

import { Button } from "./ui/button"
import { CalendarIcon, HomeIcon, LogInIcon, LogOutIcon } from "lucide-react"
import { SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "./ui/sheet"
import { Sheet } from "./ui/sheet"
import Link from "next/link"
import Image from "next/image"
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog"
import { Avatar, AvatarImage } from "./ui/avatar"

interface QuickSearchOption {
    title: string
}

const quickSearchOptions: QuickSearchOption[] = [
    { title: "Cabelo" },
    { title: "Barba" },
    { title: "Acabamento" },
    { title: "Sobrancelha" },
    { title: "Massagem" },
    { title: "Hidratação" },
]

const SidebarSheet = () => {
    // Mock login state
    const isLoggedIn = false;

    return (
        <SheetContent className="overflow-y-auto">
            <SheetHeader>
                <SheetTitle className="text-left">Menu</SheetTitle>
            </SheetHeader>

            <div className="flex items-center justify-between gap-3 border-b border-solid py-5">
                {isLoggedIn ? (
                    <div className="flex items-center gap-2">
                        <Avatar>
                            <AvatarImage src="https://github.com/shadcn.png" />
                        </Avatar>
                        <div>
                            <p className="font-bold">Vitor</p>
                            <p className="text-xs">vitor@example.com</p>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center justify-between w-full gap-3">
                        <h2 className="font-bold">Olá, faça seu login!</h2>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="icon">
                                    <LogInIcon />
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="w-[90%] rounded-2xl">
                                {/* Login Dialog Content Placeholder */}
                                <div className="p-4 text-center">Login Form Placeholder</div>
                            </DialogContent>
                        </Dialog>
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
                <Button className="justify-start gap-2" variant="ghost" asChild>
                    <Link href="/bookings">
                        <CalendarIcon size={18} />
                        Agendamentos
                    </Link>
                </Button>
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
                    <Button variant="ghost" className="justify-start gap-2">
                        <LogOutIcon size={18} />
                        Sair da conta
                    </Button>
                </div>
            )}
        </SheetContent>
    )
}

export default SidebarSheet
