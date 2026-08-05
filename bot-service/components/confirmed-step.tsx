"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookingState } from "../types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Copy, Phone } from "lucide-react";

interface ConfirmedStepProps {
  bookingState: BookingState;
  onClose: () => void;
}

export const ConfirmedStep: React.FC<ConfirmedStepProps> = ({
  bookingState,
  onClose,
}) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const { service, barbershop, date, time } = bookingState;

  const formattedDate = date
    ? date.toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })
    : "Não informada";

  const formattedPrice = service
    ? Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(Number(service.priceInCents) / 100)
    : "R$ 50,00";

  const phones = barbershop?.phones?.length
    ? barbershop.phones
    : ["(11) 98204-5108", "(11) 99503-2351"];

  const handleCopy = (phone: string, index: number) => {
    navigator.clipboard.writeText(phone);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="w-full space-y-4 rounded-2xl border border-border bg-card p-4 shadow-sm">
      {/* Top Banner / Map Header */}
      <div className="relative h-32 w-full overflow-hidden rounded-xl bg-muted">
        <Image
          src={barbershop?.imageUrl || "/logo.png"}
          alt={barbershop?.name || "Barbearia"}
          fill
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-card/90 p-2 backdrop-blur-sm">
          <p className="font-bold text-sm text-card-foreground">
            {barbershop?.name || "Vintage Barber"}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {barbershop?.address || "Avenida São Sebastião, 357, São Paulo"}
          </p>
        </div>
      </div>

      {/* CONFIRMADO Badge */}
      <div>
        <Badge className="bg-[#235334]/15 text-[#235334] hover:bg-[#235334]/20 border-none font-bold uppercase tracking-wider px-3 py-1">
          CONFIRMADO
        </Badge>
      </div>

      {/* Summary Box */}
      <div className="rounded-xl border border-border bg-muted/40 p-4 space-y-3">
        <div className="flex items-center justify-between border-b border-border/50 pb-2">
          <span className="font-bold text-base text-card-foreground">
            {service?.name || "Corte de Cabelo"}
          </span>
          <span className="font-bold text-base text-[#235334]">
            {formattedPrice}
          </span>
        </div>

        <div className="space-y-1.5 text-xs text-muted-foreground">
          <div className="flex justify-between">
            <span>Data</span>
            <span className="font-medium text-card-foreground">
              {formattedDate}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Horário</span>
            <span className="font-medium text-card-foreground">
              {time || "09:45"}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Barbearia</span>
            <span className="font-medium text-card-foreground">
              {barbershop?.name || "Vintage Barber"}
            </span>
          </div>
        </div>
      </div>

      {/* Phones section */}
      <div className="space-y-2">
        {phones.map((phone, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between rounded-xl border border-border p-2.5 text-sm"
          >
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-muted-foreground" />
              <span>{phone}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopy(phone, idx)}
              className="rounded-full h-8 text-xs gap-1"
            >
              {copiedIndex === idx ? (
                <>
                  <Check className="size-3 text-green-600" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  Copiar
                </>
              )}
            </Button>
          </div>
        ))}
      </div>

      {/* Footer Buttons */}
      <div className="flex gap-2 pt-2">
        <Button
          variant="outline"
          onClick={onClose}
          className="flex-1 rounded-xl py-3 font-semibold"
        >
          Voltar
        </Button>
        <Button
          asChild
          variant="default"
          className="flex-1 rounded-xl bg-[#235334] text-white py-3 font-semibold hover:bg-[#1d432a]"
        >
          <Link href="/bookings" onClick={onClose}>
            Ver Agendamentos
          </Link>
        </Button>
      </div>
    </div>
  );
};
