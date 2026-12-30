export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Dees's Saloon",
  title: "Dees's Saloon — Beauty Galaxy",
  description:
    "An interactive, futuristic 3D beauty portfolio and salon experience by Dees's Saloon.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  enable3D: process.env.NEXT_PUBLIC_ENABLE_3D !== "false",
  enableAudio: process.env.NEXT_PUBLIC_ENABLE_AUDIO === "true",
} as const;
