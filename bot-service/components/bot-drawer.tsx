"use client";

import React, { useState, useRef, useEffect } from "react";
import { useBot } from "../context/bot-context";
import { BarbershopWithServices } from "../types";
import { DatePickerStep } from "./date-picker-step";
import { TimePickerStep } from "./time-picker-step";
import { SummaryStep } from "./summary-step";
import { ConfirmedStep } from "./confirmed-step";
import {
  ChevronLeft,
  Sparkles,
  Send,
  X,
  CheckCircle2,
  Calendar,
  Clock,
  Scissors,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarbershopService } from "@/generated/prisma/client";

import { useAuth } from "@/context/auth-context";

export const BotDrawer: React.FC = () => {
  const {
    isOpen,
    step,
    bookingState,
    messages,
    allBarbershops,
    isLoading,
    error,
    closeBot,
    selectBarbershop,
    selectService,
    selectDate,
    selectTime,
    submitContactInfo,
    confirmBooking,
    sendMessage,
  } = useBot();

  const { user } = useAuth();

  const [inputVal, setInputVal] = useState("");
  const [contactName, setContactName] = useState(user?.name || "");
  const [contactPhone, setContactPhone] = useState("");

  useEffect(() => {
    if (user?.name && !contactName) {
      setContactName(user.name);
    }
  }, [user, contactName]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, step, isOpen]);

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    sendMessage(inputVal);
    setInputVal("");
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim()) return;
    submitContactInfo(contactName, contactPhone || "(11) 99999-9999");
  };

  const currentBarbershop = (bookingState.barbershop && "services" in bookingState.barbershop ? bookingState.barbershop : allBarbershops[0]) as BarbershopWithServices | undefined;
  const availableServices = currentBarbershop?.services || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-2 sm:p-4">
      {/* Mobile Frame Container */}
      <div className="relative flex h-[92vh] w-full max-w-[440px] flex-col overflow-hidden rounded-3xl bg-background shadow-2xl border border-border">
        {/* Header */}
        <div className="flex flex-col border-b border-border bg-card px-4 py-3">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={closeBot}
              className="rounded-full"
            >
              <ChevronLeft className="size-5 text-foreground" />
            </Button>
            <h2 className="text-xl font-bold italic tracking-wide text-foreground font-serif">
              Agenda.ai
            </h2>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={closeBot}
              className="rounded-full"
            >
              <X className="size-5 text-muted-foreground" />
            </Button>
          </div>
          {/* Subtitle Card */}
          <div className="mt-2 rounded-xl bg-muted/60 px-3 py-2 text-center text-xs font-medium text-muted-foreground">
            Seu assistente de agendamentos está online.
          </div>
        </div>

        {/* Chat Body Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/20">
          {messages.map((msg) => (
            <div key={msg.id} className="space-y-2">
              {msg.sender === "bot" ? (
                <div className="flex items-start gap-2 max-w-[85%]">
                  {/* Green Bot Icon */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#235334]/15 text-[#235334]">
                    <Sparkles className="size-4" />
                  </div>
                  {/* Bot Bubble */}
                  <div className="rounded-2xl rounded-tl-xs bg-card p-3 text-sm text-card-foreground shadow-xs border border-border/50 whitespace-pre-line leading-relaxed">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div className="flex justify-end">
                  {/* User Bubble */}
                  <div className="max-w-[80%] rounded-2xl rounded-tr-xs bg-muted px-4 py-2.5 text-sm text-foreground shadow-xs">
                    {msg.text}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Interactive Step Widgets inside flow */}

          {/* STEP: SELECT_BARBERSHOP (if multiple & non selected) */}
          {step === "SELECT_BARBERSHOP" && (
            <div className="ml-10 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Selecione a barbearia
              </p>
              <div className="grid gap-2">
                {allBarbershops.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => selectBarbershop(b)}
                    className="flex items-center justify-between rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-[#235334] hover:bg-muted/40"
                  >
                    <div>
                      <p className="font-bold text-sm text-card-foreground">
                        {b.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {b.address}
                      </p>
                    </div>
                    <Button size="sm" className="rounded-lg bg-[#235334] text-white hover:bg-[#1d432a]">
                      Escolher
                    </Button>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP: SELECT_SERVICE */}
          {step === "SELECT_SERVICE" && (
            <div className="ml-10 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase">
                Serviços disponíveis
              </p>
              <div className="grid gap-2">
                {availableServices.map((srv) => (
                  <button
                    key={srv.id}
                    onClick={() => selectService(srv)}
                    className="flex items-center justify-between rounded-xl border border-border bg-card p-3 text-left transition-all hover:border-[#235334] hover:bg-muted/40"
                  >
                    <div className="space-y-1">
                      <p className="font-bold text-sm text-card-foreground">
                        {srv.name}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {srv.description}
                      </p>
                      <p className="font-bold text-xs text-[#235334]">
                        {Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(Number(srv.priceInCents) / 100)}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      className="rounded-full bg-[#235334] px-4 text-white hover:bg-[#1d432a]"
                    >
                      Reservar
                    </Button>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP: SELECT_DATE */}
          {step === "SELECT_DATE" && (
            <div className="ml-10">
              <DatePickerStep
                onSelectDate={selectDate}
                selectedDate={bookingState.date}
              />
            </div>
          )}

          {/* STEP: SELECT_TIME */}
          {step === "SELECT_TIME" && (
            <div className="ml-10">
              <TimePickerStep
                onSelectTime={selectTime}
                selectedTime={bookingState.time}
                selectedDate={bookingState.date}
              />
            </div>
          )}

          {/* STEP: INPUT_CONTACT */}
          {step === "INPUT_CONTACT" && (
            <form
              onSubmit={handleContactSubmit}
              className="ml-10 space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm"
            >
              <p className="text-xs font-bold uppercase text-muted-foreground">
                Seus dados de contato
              </p>
              <div className="space-y-2">
                <Input
                  placeholder="Seu nome completo"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  required
                  className="rounded-xl border-border"
                />
                <Input
                  placeholder="Seu telefone (ex: 11 98204-5108)"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  required
                  className="rounded-xl border-border"
                />
              </div>
              <Button
                type="submit"
                className="w-full rounded-xl bg-[#235334] text-white font-bold hover:bg-[#1d432a]"
              >
                Continuar
              </Button>
            </form>
          )}

          {/* STEP: SUMMARY */}
          {step === "SUMMARY" && (
            <div className="ml-10">
              <SummaryStep
                bookingState={bookingState}
                onConfirm={confirmBooking}
                isLoading={isLoading}
              />
            </div>
          )}

          {/* STEP: CONFIRMED */}
          {step === "CONFIRMED" && (
            <div className="ml-10">
              <ConfirmedStep
                bookingState={bookingState}
                onClose={closeBot}
              />
            </div>
          )}

          {error && (
            <div className="ml-10 rounded-xl bg-destructive/10 p-3 text-xs text-destructive font-medium">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Footer Input Bar */}
        {step !== "CONFIRMED" && (
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-border bg-card p-3"
          >
            <Input
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Digite sua mensagem"
              className="flex-1 rounded-full border-border bg-muted/30 px-4"
            />
            <Button
              type="submit"
              size="icon"
              className="rounded-full bg-[#235334] text-white hover:bg-[#1d432a] shrink-0"
            >
              <Send className="size-4" />
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
