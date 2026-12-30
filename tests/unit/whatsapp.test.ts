import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

describe("buildWhatsAppUrl", () => {
  it("sanitizes phone number and encodes message text", () => {
    const url = buildWhatsAppUrl({
      phone: "+1 (555) 123-4567",
      message: "Hello Dees's Saloon!",
    });
    expect(url).toBe("https://wa.me/15551234567?text=Hello%20Dees's%20Saloon!");
  });
});
