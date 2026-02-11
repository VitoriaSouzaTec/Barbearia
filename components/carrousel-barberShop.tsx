import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel"



export function CarouselBarberShop() {
    const images = [
  "/barbearia1.png",
  "/barbearia2.png",
  "/barbearia3.png",
  "/barbearia4.png",
  "/barbearia5.png",
]
    return (
        <>
            <h2 className="font-bold p-4">Recomendados</h2>

            <Carousel className="p-4 max-w-xs">
  <CarouselContent className="gap-4">
    {images.map((src, index) => (
      <CarouselItem key={index} className="basis-[85%]">
        <Card>
          <CardContent className="relative h-40 p-0">
            <Image
              src={src}
              alt={`Barbearia ${index + 1}`}
              fill
              className="object-cover rounded-md"
            />
          </CardContent>
        </Card>
      </CarouselItem>
    ))}
  </CarouselContent>
</Carousel>
        </>
    )
}
