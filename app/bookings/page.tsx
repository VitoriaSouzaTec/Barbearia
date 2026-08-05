import Header from "@/components/header";
import { Footer } from "@/components/footer";
import { PageContainer, PageSectionTitle, PageSectionContent } from "@/components/ui/page";
import { getUserBookings } from "@/bot-service/actions/booking";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

export default async function BookingsPage() {
  const bookings = await getUserBookings();

  const now = new Date();
  const confirmedBookings = bookings.filter((b) => new Date(b.date) >= now);
  const finishedBookings = bookings.filter((b) => new Date(b.date) < now);

  return (
    <>
      <Header />
      <PageContainer>
        <PageSectionContent>
          <PageSectionTitle>Agendamentos</PageSectionTitle>

          {/* CONFIRMADOS */}
          <div className="mt-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              CONFIRMADOS
            </h3>
            {confirmedBookings.length === 0 ? (
              <p className="text-sm text-muted-foreground py-2">
                Você não possui agendamentos confirmados.
              </p>
            ) : (
              confirmedBookings.map((b) => {
                const bookingDate = new Date(b.date);
                const monthName = bookingDate.toLocaleDateString("pt-BR", { month: "long" });
                const dayNum = bookingDate.getDate();
                const timeStr = bookingDate.toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <Card key={b.id} className="flex flex-row items-center justify-between p-0 overflow-hidden rounded-2xl border-border">
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <Badge className="w-fit bg-[#235334]/15 text-[#235334] hover:bg-[#235334]/20 border-none font-bold uppercase text-[10px]">
                        CONFIRMADO
                      </Badge>
                      <div>
                        <p className="font-bold text-sm text-card-foreground">
                          {b.service.name}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <Avatar className="size-5">
                            <AvatarImage src={b.barbershop.imageUrl} />
                          </Avatar>
                          <p className="text-xs font-medium text-muted-foreground">
                            {b.barbershop.name}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex h-full flex-col items-center justify-center border-l border-border px-5 py-4 w-[110px] bg-muted/20">
                      <p className="text-[11px] capitalize text-muted-foreground font-medium">
                        {monthName}
                      </p>
                      <p className="text-2xl font-bold text-card-foreground">
                        {dayNum}
                      </p>
                      <p className="text-xs text-muted-foreground font-medium">
                        {timeStr}
                      </p>
                    </div>
                  </Card>
                );
              })
            )}
          </div>

          {/* FINALIZADOS */}
          <div className="mt-6 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              FINALIZADOS
            </h3>
            {finishedBookings.length === 0 ? (
              <p className="text-sm text-muted-foreground py-2">
                Nenhum agendamento finalizado ainda.
              </p>
            ) : (
              finishedBookings.map((b) => {
                const bookingDate = new Date(b.date);
                const monthName = bookingDate.toLocaleDateString("pt-BR", { month: "long" });
                const dayNum = bookingDate.getDate();
                const timeStr = bookingDate.toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <Card key={b.id} className="flex flex-row items-center justify-between p-0 overflow-hidden rounded-2xl border-border opacity-85">
                    <div className="flex flex-1 flex-col gap-2 p-4">
                      <Badge variant="secondary" className="w-fit border-none font-bold uppercase text-[10px]">
                        FINALIZADO
                      </Badge>
                      <div>
                        <p className="font-bold text-sm text-card-foreground">
                          {b.service.name}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <Avatar className="size-5">
                            <AvatarImage src={b.barbershop.imageUrl} />
                          </Avatar>
                          <p className="text-xs font-medium text-muted-foreground">
                            {b.barbershop.name}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex h-full flex-col items-center justify-center border-l border-border px-5 py-4 w-[110px] bg-muted/20">
                      <p className="text-[11px] capitalize text-muted-foreground font-medium">
                        {monthName}
                      </p>
                      <p className="text-2xl font-bold text-card-foreground">
                        {dayNum}
                      </p>
                      <p className="text-xs text-muted-foreground font-medium">
                        {timeStr}
                      </p>
                    </div>
                  </Card>
                );
              })
            )}
          </div>
        </PageSectionContent>
      </PageContainer>
      <Footer />
    </>
  );
}
