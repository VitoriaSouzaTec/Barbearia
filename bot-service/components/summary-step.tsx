"use client";

import React from "react";
import { BookingState } from "../types";
import { Button } from "@/components/ui/button";

interface SummaryStepProps {
  bookingState: BookingState;
  onConfirm: () => void;
  isLoading?: boolean;
}

export const SummaryStep: React.FC<SummaryStepProps> = ({
  bookingState,
  onConfirm,
  isLoading = false,
}) => {
  const { service, barbershop, date, time, userName, userPhone } = bookingState;

  const formattedDate = date
    ? date.toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })
    : "Não informada";

  const formattedPrice = service
    ? Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(Number(service.priceInCents) / 100)
    : "R$ 0,00";

  return (
    <div className="w-full space-y-4 rounded-2xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div>
          <h3 className="font-bold text-base text-card-foreground">
            {service?.name || "Serviço"}
          </h3>
          <p className="text-xs text-muted-foreground">{userName} {userPhone ? `(${userPhone})` : ""}</p>
        </div>
        <span className="font-bold text-base text-[#235334]">
          {formattedPrice}
        </span>
      </div>

      <div className="space-y-2 text-sm text-muted-foreground">
        <div className="flex justify-between">
          <span>Data</span>
          <span className="font-medium text-card-foreground">{formattedDate}</span>
        </div>
        <div className="flex justify-between">
          <span>Horário</span>
          <span className="font-medium text-card-foreground">{time || "--:--"}</span>
        </div>
        <div className="flex justify-between">
          <span>Barbearia</span>
          <span className="font-medium text-card-foreground">
            {barbershop?.name || "Barbearia"}
          </span>
        </div>
      </div>

      <Button
        onClick={onConfirm}
        disabled={isLoading}
        className="w-full rounded-xl bg-[#235334] py-3 text-white font-bold hover:bg-[#1d432a] active:bg-[#173722]"
      >
        {isLoading ? "Confirmando..." : "Confirmar"}
      </Button>
    </div>
  );
};
