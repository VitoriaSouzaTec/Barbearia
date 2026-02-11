import { BarbershopService } from "@/generated/prisma/client";
import Image from "next/image";

import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

interface ServiceItemProps {
    service: BarbershopService;
}

const ServiceItem = ({ service }: ServiceItemProps) => {
    return (
        <Card>
            <CardContent className="flex items-center gap-3 p-3 w-full">
                {/* Image */}
                <div className="relative min-h-[110px] min-w-[110px] max-h-[110px] max-w-[110px]">
                    <Image
                        alt={service.name}
                        src={service.imageUrl}
                        fill
                        className="rounded-lg object-cover"
                    />
                </div>

                {/* Right Info */}
                <div className="flex flex-col w-full">
                    <h2 className="font-bold">{service.name}</h2>
                    <p className="text-sm text-gray-400">{service.description}</p>

                    {/* Price and Button */}
                    <div className="flex items-center justify-between mt-3">
                        <p className="text-primary text-sm font-bold">
                            {Intl.NumberFormat("pt-BR", {
                                style: "currency",
                                currency: "BRL",
                            }).format(Number(service.priceInCents) / 100)}
                        </p>

                        <Button variant="secondary" size="sm">
                            Reservar
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default ServiceItem;
