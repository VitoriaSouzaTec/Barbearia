// Data access layer
import { prisma } from "@/lib/prisma";

export const getbarbershop = async () => {
  try {
    const barbershops = await prisma.barbershop.findMany();
    return barbershops;
  } catch (error) {
    console.error("Erro ao buscar barbearias:", error);
    return [];
  }


}

export const getPopularBarbershops = async () => {
  const popularBarbershops = await prisma.barbershop.findMany({
    orderBy: {
      name: "desc",
    },
  });
  return popularBarbershops;
};

export const getBarbershopById = async (id: string) => {
  const barbershop = await prisma.barbershop.findUnique({
    where: {
      id,
    },
    include: {
      services: true,
    },
  });
  return barbershop;
};

export const searchBarbershops = async (search?: string) => {
  if (!search) {
    return prisma.barbershop.findMany({
      include: { services: true },
    });
  }

  return prisma.barbershop.findMany({
    where: {
      OR: [
        {
          name: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          services: {
            some: {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
          },
        },
      ],
    },
    include: {
      services: true,
    },
  });
};