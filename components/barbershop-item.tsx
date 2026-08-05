"use client";

import { Barbershop } from "@/generated/prisma/client";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "./ui/button";
import { useBot } from "@/bot-service";
import { useAuth } from "@/context/auth-context";
import { toast } from "sonner";

interface BarbershopItemProps {
  barbershop: Barbershop;
}

const BarbershopItem = ({ barbershop }: BarbershopItemProps) => {
  const { openBot } = useBot();
  const { isLoggedIn, openLoginDialog } = useAuth();

  const handleReserve = () => {
    if (!isLoggedIn) {
      toast.error("Faça login com o Google para realizar seu agendamento!");
      openLoginDialog();
      return;
    }
    openBot({ barbershop });
  };

  return (
    <div className="min-w-[167px] max-w-[167px] rounded-2xl bg-card border border-border overflow-hidden p-2 shadow-xs transition-all hover:shadow-md">
      <div className="relative h-[159px] w-full">
        <div className="absolute top-2 left-2 z-10">
          <span className="bg-[#221C3D] flex items-center gap-1 rounded-[15px] bg-opacity-[0.8] px-3 py-1 text-xs font-bold text-white backdrop-blur-xs">
            <StarIcon className="fill-primary text-primary text-xs" size={12} />
            <span className="text-xs">5,0</span>
          </span>
        </div>
        <Image
          alt={barbershop.name}
          src={barbershop.imageUrl}
          fill
          className="rounded-xl object-cover"
        />
      </div>

      <div className="px-1 py-2">
        <h2 className="overflow-hidden text-ellipsis text-nowrap font-bold text-sm text-card-foreground">
          {barbershop.name}
        </h2>
        <p className="overflow-hidden text-ellipsis text-nowrap text-xs text-muted-foreground">
          {barbershop.address}
        </p>
        <Button
          onClick={handleReserve}
          className="mt-3 w-full rounded-xl bg-[#235334] text-white hover:bg-[#1d432a]"
          size="sm"
        >
          Reservar
        </Button>
      </div>
    </div>
  );
};

export default BarbershopItem;