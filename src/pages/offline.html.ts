import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";

export const prerender = true;

const htmlEntities: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => htmlEntities[char] ?? char);

export const GET: APIRoute = () => {
  const { site, brand } = siteConfig;
  const html = `<!doctype html>
<html lang="${escapeHtml(site.language)}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="${escapeHtml(site.themeColor)}" />
    <link rel="stylesheet" href="/site.css" />
    <title>${escapeHtml(site.name)} — offline</title>
  </head>
  <body class="offline-page" data-theme="${escapeHtml(site.theme)}" data-accent="${escapeHtml(String(site.accent))}">
    <main class="offline-card">
      <p class="eyebrow">OFFLINE MODE / ${escapeHtml(brand.name)}</p>
      <h1>Нет подключения к интернету.</h1>
      <p>Проверьте соединение и попробуйте открыть страницу снова.</p>
      <a class="primary-link" href="/">Повторить <span aria-hidden="true">↗</span></a>
    </main>
  </body>
</html>`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
};
