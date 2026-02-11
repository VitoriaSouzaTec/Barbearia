import { Barbershop } from "@/generated/prisma/client";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "./ui/button";

interface BarbershopItemProps {
    barbershop: Barbershop;
}

const BarbershopItem = ({ barbershop }: BarbershopItemProps) => {
    return (
        <div className="min-w-[167px] max-w-[167px] rounded-2xl">
            <div className="relative h-[159px] w-full">
                <div className="absolute top-2 left-2 z-50">
                    <span className="bg-[#221C3D] flex items-center gap-1 rounded-[15px] bg-opacity-[0.8] px-3 py-1 text-xs font-bold text-white">
                        <StarIcon className="fill-primary text-primary text-xs" size={12} />
                        <span className="text-xs">5,0</span>
                    </span>
                </div>
                <Image
                    alt={barbershop.name}
                    src={barbershop.imageUrl}
                    style={{
                        objectFit: "cover",
                    }}
                    fill
                    className="rounded-2xl"
                />
            </div>

            <div className="px-2 py-3">
                <h2 className="overflow-hidden text-ellipsis text-nowrap font-bold">
                    {barbershop.name}
                </h2>
                <p className="overflow-hidden text-ellipsis text-nowrap text-sm text-gray-400">
                    {barbershop.address}
                </p>
                <Button className="mt-3 w-full" variant="secondary" asChild>
                    <Link href={`/barbershops/${barbershop.id}`}>Reservar</Link>
                </Button>
            </div>
        </div>
    );
};

export default BarbershopItem;