import type { MetadataRoute } from "next";

const base = "https://brackwell-recycling.vercel.app";
const paths = ["", "/accepted", "/services", "/scale-report", "/yard", "/about", "/pickup"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${base}${path}` }));
}
