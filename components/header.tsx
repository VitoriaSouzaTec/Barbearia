import React from 'react'
import Image from 'next/image'
import Link from "next/link";
import { MenuIcon } from "lucide-react";


import { Button } from "./ui/button";
import { Sheet, SheetTrigger } from "./ui/sheet"; // Import Sheet and SheetTrigger
import SidebarSheet from "./sidebar-sheet"; // Import SidebarSheet


const Header = () => {
  return (
    <header className="flex items-center justify-between px-5 py-6 bg-background">
      <Link href="/">
        <Image src="/logo.png" alt="old court" width={100} height={100} />
      </Link>

      {/* Wrap Button with Sheet and SheetTrigger */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant={'outline'} size={'icon-lg'} >
            <MenuIcon />
          </Button>
        </SheetTrigger>
        <SidebarSheet />
      </Sheet>

    </header>

  );
};

export default Header;