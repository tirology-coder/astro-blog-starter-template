import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";

export const prerender = true;

const xmlEscape = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  })[char] ?? char);

export const GET: APIRoute = () => {
  const { site, brand } = siteConfig;
  const accentMap: Record<string, string> = { red: "#e45b4f", blue: "#5b8def", green: "#4c9a75" };
  const accent = accentMap[String(site.accent)] ?? "#e45b4f";
  const background = /^#[0-9a-f]{6}$/i.test(site.themeColor) ? site.themeColor : "#111315";
  const name = xmlEscape(site.name);
  const mark = xmlEscape(brand.mark);
  const tagline = xmlEscape(brand.tagline);
  const description = xmlEscape(site.description.slice(0, 115));
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="' + name + '">' +
    '<rect width="1200" height="630" fill="' + background + '"/>' +
    '<path d="M820 0h380v630H590z" fill="#ffffff" opacity=".025"/>' +
    '<path d="M0 520h1200" stroke="#ffffff" opacity=".12"/>' +
    '<rect x="76" y="76" width="76" height="76" fill="' + accent + '"/>' +
    '<text x="114" y="128" fill="#111315" font-family="Arial,Helvetica,sans-serif" font-size="42" font-weight="800" text-anchor="middle">' + mark + '</text>' +
    '<text x="76" y="220" fill="#a4aaad" font-family="Arial,Helvetica,sans-serif" font-size="20" letter-spacing="4">' + tagline + '</text>' +
    '<text x="76" y="340" fill="#e8e9e7" font-family="Arial,Helvetica,sans-serif" font-size="64" font-weight="700">' + name + '</text>' +
    '<text x="76" y="405" fill="#a4aaad" font-family="Arial,Helvetica,sans-serif" font-size="26">' + description + '</text>' +
    '<rect x="76" y="480" width="92" height="6" fill="' + accent + '"/></svg>';
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
