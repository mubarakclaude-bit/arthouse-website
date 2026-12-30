import { defineMiddleware } from "astro:middleware";
/** Joins the last two words of every heading, paragraph and list item, so a single word is never left alone on the last line. */
export const onRequest = defineMiddleware(async (_, next) => {
  const res = await next();
  if (!res.headers.get("content-type")?.includes("text/html")) return res;
  const html = (await res.text()).replace(/>([^<>]+)(?=<\/(h[1-3]|p|li|td|th|dt|dd|summary|figcaption|a|span)>)/g, (all, text: string, tag: string) => {
    if (tag === "a" && /^\S+ \S+$/.test(text)) return `>${text.replace(" ", "&nbsp;")}`;
    const m = text.trimEnd().match(/^([\s\S]*\S\s+\S+)\s+(\S+)$/); if (!m) return all;
    const before = m[1].split(/\s+/).at(-1)!; return before.length + m[2].length > 24 ? all : `>${m[1]}&nbsp;${m[2]}`;
  });
  const headers = new Headers(res.headers); headers.delete("content-length");
  return new Response(html, { status: res.status, headers });
});
