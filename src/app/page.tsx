import { WifiQrForm } from "@/components/wifi-qr-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wifi } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 md:p-8 bg-gradient-to-br from-background to-secondary">
      <Card className="w-full max-w-lg shadow-lg border-border/50">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/10 text-primary rounded-full p-3 w-fit mb-4">
            <Wifi className="h-8 w-8" />
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight">
            WiFi Connect QR
          </CardTitle>
          <CardDescription className="text-lg">
            Generate a scannable QR code for your WiFi network.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WifiQrForm />
        </CardContent>
      </Card>
    </main>
  );
}
