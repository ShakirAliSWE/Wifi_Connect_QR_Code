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
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <Card className="w-full max-w-lg shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/20 text-primary rounded-full p-3 w-fit mb-4">
            <Wifi className="h-8 w-8" />
          </div>
          <CardTitle className="text-3xl font-headline">
            WiFi Connect QR
          </CardTitle>
          <CardDescription>
            Enter your WiFi details to generate a scannable QR code.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <WifiQrForm />
        </CardContent>
      </Card>
    </main>
  );
}
