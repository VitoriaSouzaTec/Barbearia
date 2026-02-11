"use client";

import { Smartphone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "./ui/button";

interface PhoneItemProps {
    phone: string;
}

const PhoneItem = ({ phone }: PhoneItemProps) => {
    const handleCopyPhone = () => {
        navigator.clipboard.writeText(phone);
        toast.success("Telefone copiado com sucesso!");
    };

    return (
        <div className="flex justify-between" key={phone}>
            <div className="flex items-center gap-2">
                <Smartphone />
                <p className="text-sm">{phone}</p>
            </div>

            <Button
                variant="outline"
                size="sm"
                onClick={handleCopyPhone}
            >
                Copiar
            </Button>
        </div>
    );
};

export default PhoneItem;
