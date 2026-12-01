import type { MetadataRoute } from "next";
import { profile } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} · ${profile.role}`,
    short_name: "Rishabh B.",
    description: "Portfolio of Rishabh Bandooni, Senior Frontend Engineer in Delhi NCR.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f6f3",
    theme_color: "#1d2118",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
