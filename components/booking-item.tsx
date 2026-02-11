import { Button } from "@/components/ui/button"
import {Card} from "@/components/ui/card"
import {Badge} from "@/components/ui/badge"
import { Avatar } from "@/components/ui/avatar"
import { AvatarImage } from "./ui/avatar"


export function BookingItem () {
  return (
    <Card className=" flex h-full w-full cursor-pointer flex-row items-center justify-between p-0 ">
      {/* Esquerda */}
      <div className="flex flex-1 flex-col gap-4 p-4">
        <Badge>Comfirmado</Badge>
        <div className="flex flex-col gap-2">
          <p className="font-bold">Corte de cabelo</p>
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src="https://utfs.io/f/5832df58-cfd7-4b3f-b102-42b7e150ced2-16r.png"/>
            </Avatar>
             <p className="text-sm font-medium ">Barbearia do João</p>
          </div>

          
        </div>
      </div>
      {/* Direita */}

      <div className="flex h-full flex-col items center justify-center border-l py-3 w-[106px]">
        <p className="text-xs capitalize">Fevereiro</p>
        <p className="text2xl">13</p>
        <p className="text-xs">09:45</p>
      </div>
    </Card>
  )
}
