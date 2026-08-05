"use client";

import { Barbershop, BarbershopService } from "@/generated/prisma/client";
import Image from "next/image";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { useBot } from "@/bot-service";
import { useAuth } from "@/context/auth-context";
import { toast } from "sonner";

interface ServiceItemProps {
  service: BarbershopService;
  barbershop?: Barbershop;
}

const ServiceItem = ({ service, barbershop }: ServiceItemProps) => {
  const { openBot } = useBot();
  const { isLoggedIn, openLoginDialog } = useAuth();

  const handleReserve = () => {
    if (!isLoggedIn) {
      toast.error("Faça login com o Google para realizar seu agendamento!");
      openLoginDialog();
      return;
    }
    openBot({ service, barbershop });
  };

  return (
    <Card className="rounded-2xl border-border">
      <CardContent className="flex items-center gap-3 p-3 w-full">
        {/* Image */}
        <div className="relative min-h-[110px] min-w-[110px] max-h-[110px] max-w-[110px] overflow-hidden rounded-xl">
          <Image
            alt={service.name}
            src={service.imageUrl}
            fill
            className="object-cover"
          />
        </div>

        {/* Right Info */}
        <div className="flex flex-col w-full">
          <h2 className="font-bold text-card-foreground">{service.name}</h2>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
            {service.description}
          </p>

          {/* Price and Button */}
          <div className="flex items-center justify-between mt-3">
            <p className="text-[#235334] text-sm font-bold">
              {Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL",
              }).format(Number(service.priceInCents) / 100)}
            </p>

            <Button
              onClick={handleReserve}
              className="rounded-full bg-[#235334] text-white hover:bg-[#1d432a]"
              size="sm"
            >
              Reservar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ServiceItem;
