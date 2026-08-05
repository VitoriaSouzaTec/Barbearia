import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

export function BookingItem() {
  return (
    <Link href="/bookings" className="block w-full">
      <Card className="flex h-full w-full cursor-pointer flex-row items-center justify-between p-0 rounded-2xl border-border hover:shadow-md transition-all">
        {/* Esquerda */}
        <div className="flex flex-1 flex-col gap-3 p-4">
          <Badge className="w-fit bg-[#235334]/15 text-[#235334] hover:bg-[#235334]/20 border-none font-bold uppercase text-[10px]">
            Confirmado
          </Badge>
          <div className="flex flex-col gap-1">
            <p className="font-bold text-sm text-card-foreground">Corte de cabelo</p>
            <div className="flex items-center gap-2">
              <Avatar className="h-5 w-5">
                <AvatarImage src="https://utfs.io/f/5832df58-cfd7-4b3f-b102-42b7e150ced2-16r.png" />
              </Avatar>
              <p className="text-xs font-medium text-muted-foreground">Vintage Barber</p>
            </div>
          </div>
        </div>
        {/* Direita */}
        <div className="flex h-full flex-col items-center justify-center border-l border-border py-4 px-5 w-[106px] bg-muted/20">
          <p className="text-[11px] capitalize text-muted-foreground font-medium">Agosto</p>
          <p className="text-2xl font-bold text-card-foreground">06</p>
          <p className="text-xs text-muted-foreground font-medium">09:45</p>
        </div>
      </Card>
    </Link>
  );
}
