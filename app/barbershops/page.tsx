import Header from "@/components/header";
import BarbershopItem from "@/components/barbershop-item";
import Search from "@/components/ui/search";
import { searchBarbershops } from "@/data/barbershop";
import { PageContainer, PageSectionTitle } from "@/components/ui/page";

interface BarbershopsPageProps {
  searchParams: Promise<{
    search?: string;
  }>;
}

export default async function BarbershopsPage({
  searchParams,
}: BarbershopsPageProps) {
  const { search } = await searchParams;
  const barbershops = await searchBarbershops(search);

  return (
    <>
      <Header />
      <PageContainer>
        <Search initialSearch={search} />

        <div className="py-4">
          <PageSectionTitle>
            {search ? `Resultados para "${search}"` : "Todas as Barbearias"}
          </PageSectionTitle>

          {barbershops.length === 0 ? (
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Nenhuma barbearia encontrada.
            </p>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {barbershops.map((barbershop) => (
                <BarbershopItem key={barbershop.id} barbershop={barbershop} />
              ))}
            </div>
          )}
        </div>
      </PageContainer>
    </>
  );
}
