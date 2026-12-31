import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";

export const prerender = true;

const size = 192;

const xmlEntities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
const xmlEscape = (value: string) => value.replace(/[&<>"']/g, (char) => xmlEntities[char] ?? char);

export const GET: APIRoute = () => {
  const { site, brand } = siteConfig;
  const accentColors: Record<string, string> = { red: "#e45b4f", blue: "#5b8def", green: "#4c9a75" };
  const accent = accentColors[String(site.accent)] ?? "#e45b4f";
  const background = /^#[0-9a-f]{6}$/i.test(site.themeColor) ? site.themeColor : "#111315";
  const mark = xmlEscape(brand.mark);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="${xmlEscape(site.name)}"><rect width="${size}" height="${size}" fill="${background}"/><rect x="${size*.12}" y="${size*.12}" width="${size*.76}" height="${size*.76}" fill="${accent}"/><text x="50%" y="53%" fill="#111315" font-family="Arial,Helvetica,sans-serif" font-size="${size*.42}" font-weight="800" text-anchor="middle" dominant-baseline="middle">${mark}</text></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
};
