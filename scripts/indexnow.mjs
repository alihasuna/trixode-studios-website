#!/usr/bin/env node
// Tells Bing, Yandex, Seznam and other IndexNow engines that pages changed,
// so they recrawl now instead of in weeks. Bing's index also feeds ChatGPT
// search and Copilot answers. Run after a production deploy that changes copy:
//   node scripts/indexnow.mjs            # every URL in the live sitemap
//   node scripts/indexnow.mjs /lab /     # only these paths
// The key file is public/7e4e7b8f6513d3ff63b3e59e65e561bd.txt; keep the two in step.

const HOST = "www.trixode-studios.com"
const ORIGIN = `https://${HOST}`
const KEY = "7e4e7b8f6513d3ff63b3e59e65e561bd"

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`)
  const xml = await res.text()
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
}

const paths = process.argv.slice(2)
const urlList = paths.length
  ? paths.map((p) => new URL(p, ORIGIN).toString())
  : await sitemapUrls()

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
})
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`)
if (res.status >= 300) process.exit(1)
