import { Barbershop, BarbershopService } from "@/generated/prisma/client";

export type BarbershopWithServices = Barbershop & {
  services: BarbershopService[];
};

export type BotStep =
  | "WELCOME"
  | "SELECT_BARBERSHOP"
  | "SELECT_SERVICE"
  | "SELECT_DATE"
  | "SELECT_TIME"
  | "INPUT_CONTACT"
  | "SUMMARY"
  | "CONFIRMED";

export interface BotMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: Date;
  step?: BotStep;
}

export interface BookingState {
  barbershop?: BarbershopWithServices | Barbershop | null;
  service?: BarbershopService | null;
  date?: Date | null;
  time?: string | null;
  userName?: string;
  userPhone?: string;
  bookingId?: string;
}

export interface OpenBotOptions {
  barbershop?: BarbershopWithServices | Barbershop;
  service?: BarbershopService;
}
