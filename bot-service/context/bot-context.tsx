"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Barbershop, BarbershopService } from "@/generated/prisma/client";
import { BotMessage, BookingState, BotStep, OpenBotOptions, BarbershopWithServices } from "../types";
import { createBotBooking, getBotBarbershops } from "../actions/booking";

interface BotContextType {
  isOpen: boolean;
  step: BotStep;
  bookingState: BookingState;
  messages: BotMessage[];
  allBarbershops: BarbershopWithServices[];
  isLoading: boolean;
  error: string | null;

  openBot: (options?: OpenBotOptions) => void;
  closeBot: () => void;
  resetBot: () => void;
  selectBarbershop: (barbershop: BarbershopWithServices) => void;
  selectService: (service: BarbershopService) => void;
  selectDate: (date: Date) => void;
  selectTime: (time: string) => void;
  submitContactInfo: (name: string, phone: string) => void;
  confirmBooking: () => Promise<boolean>;
  sendMessage: (text: string) => void;
}



const BotContext = createContext<BotContextType | undefined>(undefined);

const INITIAL_WELCOME_MESSAGE: BotMessage = {
  id: "msg-welcome",
  sender: "bot",
  text: "Olá! Sou o Agenda.ai, seu assistente pessoal.\n\nEstou aqui para te auxiliar a agendar seu corte ou barba, encontrar as barbearias disponíveis perto de você e responder às suas dúvidas.",
  timestamp: new Date(),
  step: "WELCOME",
};

export const BotProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<BotStep>("WELCOME");
  const [bookingState, setBookingState] = useState<BookingState>({});
  const [messages, setMessages] = useState<BotMessage[]>([INITIAL_WELCOME_MESSAGE]);
  const [allBarbershops, setAllBarbershops] = useState<BarbershopWithServices[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch available barbershops when component mounts
  useEffect(() => {
    getBotBarbershops().then((data) => {
      setAllBarbershops(data as BarbershopWithServices[]);
    });
  }, []);

  const addBotMessage = (text: string, currentStep?: BotStep) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-${Date.now()}-${Math.random()}`,
        sender: "bot",
        text,
        timestamp: new Date(),
        step: currentStep,
      },
    ]);
  };

  const addUserMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}-${Math.random()}`,
        sender: "user",
        text,
        timestamp: new Date(),
      },
    ]);
  };

  const openBot = useCallback(
    (options?: OpenBotOptions) => {
      setIsOpen(true);
      setError(null);

      const initialBarbershop = (options?.barbershop || (allBarbershops.length > 0 ? allBarbershops[0] : null)) as BarbershopWithServices | null;
      const initialService = options?.service || (initialBarbershop && "services" in initialBarbershop && initialBarbershop.services.length > 0 ? initialBarbershop.services[0] : null);

      const newBookingState: BookingState = {
        barbershop: initialBarbershop,
        service: initialService,
      };

      setBookingState(newBookingState);

      const initialMsgs: BotMessage[] = [INITIAL_WELCOME_MESSAGE];

      if (options?.barbershop && options?.service) {
        initialMsgs.push({
          id: "msg-service-preset",
          sender: "bot",
          text: `Você selecionou ${options.service.name} na ${options.barbershop.name}. Qual a data desejada para o seu agendamento?`,
          timestamp: new Date(),
          step: "SELECT_DATE",
        });
        setStep("SELECT_DATE");
      } else if (options?.barbershop) {
        initialMsgs.push({
          id: "msg-ask-service",
          sender: "bot",
          text: `Você escolheu a ${options.barbershop.name}. Qual serviço você gostaria de agendar?`,
          timestamp: new Date(),
          step: "SELECT_SERVICE",
        });
        setStep("SELECT_SERVICE");
      } else {
        initialMsgs.push({
          id: "msg-ask-barbershop",
          sender: "bot",
          text: "Qual serviço você gostaria de agendar?",
          timestamp: new Date(),
          step: "SELECT_SERVICE",
        });
        setStep("SELECT_SERVICE");
      }

      setMessages(initialMsgs);
    },
    [allBarbershops]
  );

  const closeBot = () => {
    setIsOpen(false);
  };

  const resetBot = () => {
    setStep("WELCOME");
    setBookingState({});
    setMessages([INITIAL_WELCOME_MESSAGE]);
    setError(null);
  };

  const selectBarbershop = (barbershop: BarbershopWithServices) => {
    setBookingState((prev) => ({ ...prev, barbershop }));
    addUserMessage(`Barbearia: ${barbershop.name}`);
    addBotMessage(`Ótimo! Qual serviço você deseja agendar na ${barbershop.name}?`, "SELECT_SERVICE");
    setStep("SELECT_SERVICE");
  };

  const selectService = (service: BarbershopService) => {
    setBookingState((prev) => ({ ...prev, service }));
    addUserMessage(`Serviço: ${service.name}`);
    addBotMessage(`Perfeito! Escolheu ${service.name}. Qual dia fica melhor para você?`, "SELECT_DATE");
    setStep("SELECT_DATE");
  };

  const selectDate = (date: Date) => {
    setBookingState((prev) => ({ ...prev, date }));
    const formattedDate = date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
    });
    addUserMessage(`Data: ${formattedDate}`);
    addBotMessage(`Certo. Qual horário você prefere para o dia ${formattedDate}?`, "SELECT_TIME");
    setStep("SELECT_TIME");
  };

  const selectTime = (time: string) => {
    setBookingState((prev) => ({ ...prev, time }));
    addUserMessage(`Horário: ${time}`);
    addBotMessage("Maravilha! Agora, por favor, me informe o seu nome e telefone para contato.", "INPUT_CONTACT");
    setStep("INPUT_CONTACT");
  };

  const submitContactInfo = (name: string, phone: string) => {
    setBookingState((prev) => ({ ...prev, userName: name, userPhone: phone }));
    addUserMessage(`Nome: ${name} | Tel: ${phone}`);
    addBotMessage("Aqui está o resumo do seu agendamento. Por favor, confira os dados abaixo e confirme:", "SUMMARY");
    setStep("SUMMARY");
  };

  const confirmBooking = async (): Promise<boolean> => {
    if (
      !bookingState.barbershop ||
      !bookingState.service ||
      !bookingState.date ||
      !bookingState.time ||
      !bookingState.userName
    ) {
      setError("Faltam dados para confirmar a reserva.");
      return false;
    }

    setIsLoading(true);
    setError(null);

    const year = bookingState.date.getFullYear();
    const month = String(bookingState.date.getMonth() + 1).padStart(2, "0");
    const day = String(bookingState.date.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;

    const res = await createBotBooking({
      barbershopId: bookingState.barbershop.id,
      serviceId: bookingState.service.id,
      date: dateStr,
      time: bookingState.time,
      userName: bookingState.userName,
      userPhone: bookingState.userPhone || "11999999999",
    });

    setIsLoading(false);

    if (res.success && res.booking) {
      setBookingState((prev) => ({ ...prev, bookingId: res.booking.id }));
      addUserMessage("Confirmo o agendamento!");
      addBotMessage("Agendamento confirmado com sucesso! De nada! Estou à sua disposição!", "CONFIRMED");
      setStep("CONFIRMED");
      return true;
    } else {
      setError(res.error || "Ocorreu um erro ao realizar a reserva.");
      return false;
    }
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    addUserMessage(text);

    // Smart conversational responses based on text / current step
    const lower = text.toLowerCase();
    if (step === "INPUT_CONTACT") {
      // Check if text looks like name or contact
      submitContactInfo(text, bookingState.userPhone || "(11) 98765-4321");
    } else if (lower.includes("corte") || lower.includes("barba") || lower.includes("sobrancelha")) {
      if (bookingState.barbershop && "services" in bookingState.barbershop && bookingState.barbershop.services.length > 0) {
        const found = (bookingState.barbershop as BarbershopWithServices).services.find((s) =>
          s.name.toLowerCase().includes(lower)
        );
        if (found) {
          selectService(found);
          return;
        }
      }
      addBotMessage("Entendi! Por favor selecione uma das opções de serviço abaixo:", step);
    } else if (lower.includes("hoje") || lower.includes("amanhã") || lower.includes("hoje às")) {
      const today = new Date();
      selectDate(today);
    } else {
      addBotMessage("Não entendi. Por favor, selecione nossos serviços:", "SELECT_SERVICE");
      setStep("SELECT_SERVICE");
    }
  };

  return (
    <BotContext.Provider
      value={{
        isOpen,
        step,
        bookingState,
        messages,
        allBarbershops,
        isLoading,
        error,
        openBot,
        closeBot,
        resetBot,
        selectBarbershop,
        selectService,
        selectDate,
        selectTime,
        submitContactInfo,
        confirmBooking,
        sendMessage,
      }}
    >
      {children}
    </BotContext.Provider>
  );
};

export const useBot = () => {
  const context = useContext(BotContext);
  if (!context) {
    throw new Error("useBot deve ser usado dentro de um BotProvider");
  }
  return context;
};
