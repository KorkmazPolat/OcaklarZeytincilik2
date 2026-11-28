import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ocaklar Zeytincilik",
    short_name: "Ocaklar",
    description: "Zeytin, zeytinyağı ve doğal ürünler kataloğu",
    lang: "tr",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#344e41",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
