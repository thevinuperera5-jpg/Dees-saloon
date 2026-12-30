import type { BusinessInfo } from "@/types";

export const BUSINESS_INFO: BusinessInfo = {
  name: "Dees's Saloon",
  tagline: "Beauty Galaxy",
  whatsappPhone: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "",
  locationLabel: "Studio Location",
  hoursLabel: "By Appointment",
};
