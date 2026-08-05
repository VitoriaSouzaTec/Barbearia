import { getBarbershopById } from "@/data/barbershop";
import { ChevronLeft, MapPin, MenuIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import PhoneItem from "@/components/phone-item";
import ServiceItem from "@/components/service-item";
import { Button } from "@/components/ui/button";

interface BarbershopDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

const BarbershopDetailsPage = async ({
    params,
}: BarbershopDetailsPageProps) => {
    const { id } = await params;
    const barbershop = await getBarbershopById(id);

    if (!barbershop) {
        return notFound();
    }

    return (
        <div>
            {/* Banner Image */}
            <div className="relative h-[250px] w-full">
                <Image
                    src={barbershop?.imageUrl}
                    fill
                    className="object-cover opacity-75"
                    alt={barbershop?.name}
                />

                <div className="absolute top-4 left-4 w-full">
                    <Link href="/">
                        <Button
                            size="icon"
                            variant="outline"
                            className="z-50 bg-background/50 hover:bg-background/80"
                        >
                            <ChevronLeft />
                        </Button>
                    </Link>
                </div>

                <div className="absolute top-4 right-8">
                    <Button
                        size="icon"
                        variant="outline"
                        className="z-50 bg-background/50 hover:bg-background/80"
                    >
                        <MenuIcon />
                    </Button>
                </div>
            </div>

            <div className="border-b border-solid p-5">
                <h1 className="mb-3 text-xl font-bold">{barbershop?.name}</h1>
                <div className="mb-2 flex items-center gap-2">
                    <MapPin className="text-primary" size={18} />
                    <p className="text-sm">{barbershop?.address}</p>
                </div>

                <div className="flex items-center gap-2">
                    <StarIcon className="text-primary fill-primary" size={18} />
                    <p className="text-sm">5,0 (889 avaliações)</p>
                </div>
            </div>

            <div className="border-b border-solid p-5">
                <h2 className="text-xs font-bold uppercase text-gray-400 mb-3">
                    Sobre nós
                </h2>
                <p className="text-sm text-justify">{barbershop?.description}</p>
            </div>

            <div className="border-b border-solid p-5 space-y-3">
                <h2 className="text-xs font-bold uppercase text-gray-400 mb-3">
                    Contatos
                </h2>
                {barbershop?.phones.map((phone) => (
                    <PhoneItem key={phone} phone={phone} />
                ))}
            </div>

            <div className="border-b border-solid p-5 space-y-3">
                <h2 className="text-xs font-bold uppercase text-gray-400 mb-3">
                    Serviços
                </h2>
                <div className="space-y-3">
                    {barbershop?.services.map((service) => (
                        <ServiceItem
                            key={service.id}
                            service={service}
                            barbershop={barbershop}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BarbershopDetailsPage;