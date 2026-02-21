import { parse, type HTMLElement } from "node-html-parser";
import fs from "node:fs";
import path from "node:path";
import type { TwitchAudit, Panel, PanelLink, Social, SupportLink, Shoutout, Schedule } from "../src/schema";

const TWITCH_URL = "https://www.twitch.tv/jackypoowoo/about";
const PKG_ROOT = path.resolve(import.meta.dirname, "..");
const HTML_FALLBACK_PATH = path.join(PKG_ROOT, "twitch.about.html");
const OUTPUT_PATH = path.join(PKG_ROOT, "twitch.audit.json");

const SOCIAL_DOMAINS = [
  "twitter.com",
  "x.com",
  "instagram.com",
  "youtube.com",
  "discord.gg",
  "discord.com",
  "tiktok.com",
  "facebook.com",
  "reddit.com",
  "threads.net",
];

const SUPPORT_KEYWORDS = [
  "subscribe",
  "donate",
  "tip",
  "ko-fi",
  "patreon",
  "streamlabs",
  "streamelements",
];

const DAY_PATTERN = /\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i;
const TIME_PATTERN = /\d{1,2}(:\d{2})?\s*(AM|PM)/i;

async function fetchHtml(): Promise<string | null> {
  try {
    const response = await fetch(TWITCH_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept-Language": "en-US",
      },
    });
    if (!response.ok) {
      console.warn(`Fetch returned ${response.status} — falling back to local HTML`);
      return null;
    }
    return await response.text();
  } catch (err) {
    console.warn(`Fetch failed: ${(err as Error).message} — falling back to local HTML`);
    return null;
  }
}

function loadFallbackHtml(): string | null {
  if (!fs.existsSync(HTML_FALLBACK_PATH)) return null;
  const content = fs.readFileSync(HTML_FALLBACK_PATH, "utf-8");
  const stripped = content.replace(/<!--[\s\S]*?-->/g, "").trim();
  if (stripped.length === 0) return null;
  return content;
}

function extractPlatform(url: string): string {
  try {
    const host = new URL(url).hostname.replace("www.", "");
    const domainMap: Record<string, string> = {
      "twitter.com": "Twitter",
      "x.com": "Twitter",
      "instagram.com": "Instagram",
      "youtube.com": "YouTube",
      "discord.gg": "Discord",
      "discord.com": "Discord",
      "tiktok.com": "TikTok",
      "facebook.com": "Facebook",
      "reddit.com": "Reddit",
      "threads.net": "Threads",
    };
    return domainMap[host] ?? host;
  } catch {
    return "Unknown";
  }
}

function extractPanels(root: HTMLElement): Panel[] {
  const panels: Panel[] = [];

  const selectors = [
    '[data-a-target="about-panel"]',
    ".about-section",
    '[class*="panel"]',
  ];

  let panelElements: HTMLElement[] = [];
  for (const sel of selectors) {
    panelElements = root.querySelectorAll(sel);
    if (panelElements.length > 0) break;
  }

  if (panelElements.length === 0) {
    panelElements = root.querySelectorAll("section, article");
  }

  for (const el of panelElements) {
    const heading = el.querySelector("h1, h2, h3, h4, h5, h6");
    const title = heading?.textContent?.trim() ?? "";
    const paragraphs = el.querySelectorAll("p");
    const body = paragraphs.map((p) => p.textContent?.trim()).filter(Boolean).join("\n");
    const anchors = el.querySelectorAll("a[href]");
    const links: PanelLink[] = anchors.map((a) => ({
      label: a.textContent?.trim() ?? a.getAttribute("href")!,
      url: a.getAttribute("href")!,
    }));

    if (title || body || links.length > 0) {
      panels.push({ title, body, links });
    }
  }

  return panels;
}

function extractSocials(root: HTMLElement): Social[] {
  const seen = new Set<string>();
  const socials: Social[] = [];

  for (const a of root.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href");
    if (!href) continue;

    const isSocial = SOCIAL_DOMAINS.some((domain) => href.includes(domain));
    if (isSocial && !seen.has(href)) {
      seen.add(href);
      socials.push({ platform: extractPlatform(href), url: href });
    }
  }

  return socials;
}

function extractSupportLinks(root: HTMLElement): SupportLink[] {
  const seen = new Set<string>();
  const links: SupportLink[] = [];

  for (const a of root.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href") ?? "";
    const text = a.textContent?.toLowerCase() ?? "";
    const combined = `${text} ${href.toLowerCase()}`;

    const isSupport = SUPPORT_KEYWORDS.some((kw) => combined.includes(kw));
    if (isSupport && !seen.has(href)) {
      seen.add(href);
      links.push({ label: a.textContent?.trim() ?? href, url: href });
    }
  }

  return links;
}

function extractSchedule(root: HTMLElement): Schedule {
  const textContent = root.textContent ?? "";
  const lines = textContent.split("\n").map((l) => l.trim()).filter(Boolean);

  const scheduleLines: string[] = [];
  for (const line of lines) {
    if (DAY_PATTERN.test(line) && TIME_PATTERN.test(line)) {
      scheduleLines.push(line);
    }
  }

  if (scheduleLines.length > 0) {
    return { rawText: scheduleLines.join("\n") };
  }

  return { rawText: "" };
}

function extractShoutouts(root: HTMLElement): Shoutout[] {
  const shoutouts: Shoutout[] = [];
  const panels = root.querySelectorAll(
    '[data-a-target="about-panel"], .about-section, [class*="panel"], section, article'
  );

  for (const panel of panels) {
    const heading = panel.querySelector("h1, h2, h3, h4, h5, h6");
    const title = heading?.textContent?.toLowerCase() ?? "";
    if (!title.includes("shoutout") && !title.includes("shout out")) continue;

    for (const a of panel.querySelectorAll("a[href]")) {
      const name = a.textContent?.trim();
      const url = a.getAttribute("href");
      if (name && url) {
        shoutouts.push({ name, url });
      }
    }
  }

  return shoutouts;
}

function parseHtml(html: string): TwitchAudit {
  const root = parse(html);

  const ogTitle = root.querySelector('meta[property="og:title"]')?.getAttribute("content") ?? "";
  const displayName = ogTitle.replace(/\s*-\s*Twitch$/, "").trim() || "JackyPooWoo";

  const bio =
    root.querySelector('meta[property="og:description"]')?.getAttribute("content") ??
    root.querySelector('meta[name="description"]')?.getAttribute("content") ??
    "";

  const profileImageUrl =
    root.querySelector('meta[property="og:image"]')?.getAttribute("content") ?? "";

  const ogUrl = root.querySelector('meta[property="og:url"]')?.getAttribute("content") ?? "";
  let handle = "jackypoowoo";
  if (ogUrl) {
    const match = ogUrl.match(/twitch\.tv\/([^/?#]+)/);
    if (match) handle = match[1];
  }

  return {
    channel: { handle, displayName, bio, profileImageUrl, bannerUrl: "" },
    panels: extractPanels(root),
    socials: extractSocials(root),
    supportLinks: extractSupportLinks(root),
    schedule: extractSchedule(root),
    shoutouts: extractShoutouts(root),
    lastUpdated: new Date().toISOString(),
  };
}

async function main() {
  console.log("Auditing Twitch About page for jackypoowoo...\n");

  let html = await fetchHtml();
  let usedFallback = false;

  if (!html || !html.includes("og:title")) {
    console.log("Fetch did not return rich HTML — trying local fallback...");
    html = loadFallbackHtml();
    usedFallback = true;
  }

  if (!html) {
    console.error(
      "No HTML available. Either fetch failed and twitch.about.html is empty.\n" +
        "Paste the full page source into twitch.about.html and re-run."
    );
    process.exit(1);
  }

  let result = parseHtml(html);

  if (
    !usedFallback &&
    result.panels.length === 0 &&
    result.socials.length === 0 &&
    result.supportLinks.length === 0
  ) {
    console.log("Fetched HTML appears to be an SPA shell with no panels — trying local fallback...");
    const fallbackHtml = loadFallbackHtml();
    if (fallbackHtml) {
      result = parseHtml(fallbackHtml);
    }
  }

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(result, null, 2) + "\n");

  console.log("Audit complete!");
  console.log(`  Display Name : ${result.channel.displayName}`);
  console.log(`  Panels       : ${result.panels.length}`);
  console.log(`  Socials      : ${result.socials.length}`);
  console.log(`  Support Links: ${result.supportLinks.length}`);
  console.log(`  Shoutouts    : ${result.shoutouts.length}`);
  console.log(`\nWritten to ${OUTPUT_PATH}`);
}

main();
