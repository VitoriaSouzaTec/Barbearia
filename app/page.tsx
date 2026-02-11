import Header from "@/components/header";
import Image from "next/image";
import { BookingItem } from "@/components/booking-item";

import { Footer } from "@/components/footer";
import { prisma } from "@/lib/prisma";
import { getbarbershop, getPopularBarbershops } from "@/data/barbershop";
import BarbershopItem from "@/components/barbershop-item";
import { PageContainer, PageSectionTitle, PageSectionScroller, PageSectionContent } from "@/components/ui/page";
import QuickSearch from "@/components/ui/quick-search";
import Search from "@/components/ui/search";


//server component 
export default async function Home() {
  const barbershops = await getbarbershop();
  const popularBarbershops = await getPopularBarbershops();
  return (
    <>
      <Header />
      <PageContainer>
        <Search/>
        <QuickSearch/>
      
          <Image
            src="/banner.jpg"
            alt="Agende nos melhores com a old court"
            width={1920}
            height={1080}
            className="h-auto w-full rounded-lg"
          />
        

        <PageSectionContent>
          {/* Composition Pattern */}
          <PageSectionTitle>Agendamentos</PageSectionTitle>
          <BookingItem />
        </PageSectionContent>

        {/*  Barbearias*/}
        <PageSectionContent>
          <PageSectionTitle>Barbearias</PageSectionTitle>
          <PageSectionScroller> 
            {barbershops.map((barbershop) => (
              <BarbershopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </PageSectionScroller>
        </PageSectionContent>

        {/*  Populares*/}
         <PageSectionContent>
          <PageSectionTitle>Mais Populares</PageSectionTitle>
          <PageSectionScroller> 
            {popularBarbershops.map((barbershop) => (
              <BarbershopItem key={barbershop.id} barbershop={barbershop} />
            ))}
          </PageSectionScroller>
        </PageSectionContent>
      </PageContainer>
    </>

  );
}
