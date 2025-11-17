"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import QRCode from "qrcode";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Download, Loader2, Lock, Shield, Wifi } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const formSchema = z
  .object({
    ssid: z.string().min(1, { message: "SSID cannot be empty." }),
    password: z.string(),
    security: z.enum(["WPA", "WEP", "nopass"], {
      required_error: "You need to select a security type.",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.security !== "nopass" && data.password.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["password"],
        message: "Password is required for this security type.",
      });
    }
  });

type WifiFormValues = z.infer<typeof formSchema>;

export function WifiQrForm() {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const { toast } = useToast();

  const form = useForm<WifiFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ssid: "",
      password: "",
      security: "WPA",
    },
  });

  const securityType = form.watch("security");

  const escapeWifiCreds = (str: string) => {
    return str.replace(/([\\;,"])/g, "\\$1");
  };

  async function onSubmit(values: WifiFormValues) {
    setIsGenerating(true);
    setQrCodeDataUrl(null);

    const ssid = escapeWifiCreds(values.ssid);
    const password =
      values.security === "nopass" ? "" : escapeWifiCreds(values.password);

    const wifiString =
      values.security === "nopass"
        ? `WIFI:T:nopass;S:${ssid};;`
        : `WIFI:T:${values.security};S:${ssid};P:${password};;`;

    try {
      const dataUrl = await QRCode.toDataURL(wifiString, {
        width: 320,
        margin: 1,
        errorCorrectionLevel: "H",
        color: {
          dark: "#0f172a", // A dark color that works well in both light and dark modes
          light: "#00000000", // Transparent background
        },
      });
      setQrCodeDataUrl(dataUrl);
    } catch (err) {
      console.error(err);
      toast({
        variant: "destructive",
        title: "Error generating QR code",
        description: "An unexpected error occurred. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  }

  const handleDownload = () => {
    if (!qrCodeDataUrl) return;
    const link = document.createElement("a");
    link.href = qrCodeDataUrl;
    link.download = `wifi-qr-${form.getValues("ssid")}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="ssid"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Network Name (SSID)</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Wifi className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="e.g., MyHomeWiFi"
                      {...field}
                      className="pl-10"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="security"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Security Type</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="grid grid-cols-2 sm:grid-cols-3 gap-4"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="WPA" />
                      </FormControl>
                      <FormLabel className="font-normal">WPA/WPA2</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="WEP" />
                      </FormControl>
                      <FormLabel className="font-normal">WEP</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="nopass" />
                      </FormControl>
                      <FormLabel className="font-normal">None</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {securityType !== "nopass" && (
            <div className="transition-all duration-300 animate-in fade-in">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          type="password"
                          placeholder="Your network password"
                          {...field}
                          className="pl-10"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          <Button
            type="submit"
            className="w-full text-lg py-6"
            disabled={isGenerating}
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Shield className="mr-2 h-4 w-4" />
                Generate Secure QR Code
              </>
            )}
          </Button>
        </form>
      </Form>

      {qrCodeDataUrl && (
        <div className="mt-8 flex flex-col items-center gap-6 transition-opacity duration-500 animate-in fade-in">
          <h3 className="text-xl font-medium text-center">Scan to Connect!</h3>
          <Card className="p-4 bg-background/80 shadow-md">
            <CardContent className="p-0 bg-white rounded-sm">
              <Image
                src={qrCodeDataUrl}
                alt="WiFi QR Code"
                width={280}
                height={280}
                className="rounded-md"
              />
            </CardContent>
          </Card>
          <Button
            onClick={handleDownload}
            variant="secondary"
            className="w-full max-w-xs"
          >
            <Download className="mr-2 h-4 w-4" />
            Download QR Code
          </Button>
        </div>
      )}
    </>
  );
}
