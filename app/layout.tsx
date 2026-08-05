import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { BotProvider, BotDrawer } from "@/bot-service";
import { AuthProvider } from "@/context/auth-context";
import { LoginDialog } from "@/components/login-dialog";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Old Court Barbearia | Agenda.ai",
  description: "Barbearia Old Court - Agende seu atendimento online",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${jakarta.variable} antialiased min-h-screen bg-background text-foreground`}>
        <AuthProvider>
          <BotProvider>
            {children}
            <BotDrawer />
            <LoginDialog />
            <Toaster />
          </BotProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
