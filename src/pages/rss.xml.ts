import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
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

export const GET: APIRoute = async () => {
  const { site, blog } = siteConfig;
  if (!blog.enabled) return new Response("Not Found", { status: 404 });
  const origin = site.url.replace(/\/$/, "");
  const posts = (await getCollection("blog", ({ data }) => !data.draft && data.pubDate <= new Date()))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  const items = posts.map((post) => {
    const url = new URL(`/blog/${post.id}/`, `${origin}/`).toString();
    const categories = post.data.tags.map((tag) => `<category>${xmlEscape(tag)}</category>`).join("");
    return `<item><title>${xmlEscape(post.data.title)}</title><link>${xmlEscape(url)}</link><guid isPermaLink="true">${xmlEscape(url)}</guid><description>${xmlEscape(post.data.description)}</description><pubDate>${post.data.pubDate.toUTCString()}</pubDate>${categories}</item>`;
  }).join("");

  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${xmlEscape(blog.title)}</title><link>${xmlEscape(new URL("/", `${origin}/`).toString())}</link><description>${xmlEscape(blog.description)}</description><language>${xmlEscape(site.language)}</language><lastBuildDate>${new Date().toUTCString()}</lastBuildDate><atom:link xmlns:atom="http://www.w3.org/2005/Atom" href="${xmlEscape(new URL("/rss.xml", `${origin}/`).toString())}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
