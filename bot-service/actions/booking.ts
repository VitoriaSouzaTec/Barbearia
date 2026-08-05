"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export interface CreateBookingInput {
  barbershopId: string;
  serviceId: string;
  date: string; // ISO date string (YYYY-MM-DD)
  time: string; // HH:mm format, e.g. "09:45"
  userName: string;
  userPhone: string;
}

export async function createBotBooking(input: CreateBookingInput) {
  try {
    const { barbershopId, serviceId, date, time, userName, userPhone } = input;

    if (!barbershopId || !serviceId || !date || !time || !userName) {
      return { success: false, error: "Dados incompletos para agendamento." };
    }

    // Clean phone number for ID creation
    const cleanPhone = userPhone.replace(/\D/g, "") || "00000000000";
    const userId = `bot_user_${cleanPhone}`;
    const userEmail = `${cleanPhone}@agenda.bot`;

    // Upsert User
    await prisma.user.upsert({
      where: { id: userId },
      update: {
        name: userName,
      },
      create: {
        id: userId,
        name: userName,
        email: userEmail,
        emailVerified: false,
      },
    });

    // Calculate exact booking DateTime
    const [hours, minutes] = time.split(":").map(Number);
    const bookingDate = new Date(date);
    bookingDate.setHours(hours, minutes, 0, 0);

    const booking = await prisma.booking.create({
      data: {
        barbershopId,
        serviceId,
        userId,
        date: bookingDate,
      },
      include: {
        barbershop: true,
        service: true,
      },
    });

    revalidatePath("/");
    revalidatePath("/bookings");

    return {
      success: true,
      booking: {
        id: booking.id,
        date: booking.date,
        barbershopName: booking.barbershop.name,
        serviceName: booking.service.name,
        servicePriceInCents: booking.service.priceInCents,
        phones: booking.barbershop.phones,
        address: booking.barbershop.address,
      },
    };
  } catch (error) {
    console.error("Erro ao criar agendamento via bot:", error);
    return { success: false, error: "Não foi possível concluir o agendamento." };
  }
}

export async function getBotBarbershops() {
  try {
    return await prisma.barbershop.findMany({
      include: {
        services: true,
      },
    });
  } catch (error) {
    console.error("Erro ao carregar barbearias:", error);
    return [];
  }
}

export async function getUserBookings() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        barbershop: true,
        service: true,
      },
      orderBy: {
        date: "desc",
      },
    });
    return bookings;
  } catch (error) {
    console.error("Erro ao carregar agendamentos:", error);
    return [];
  }
}
