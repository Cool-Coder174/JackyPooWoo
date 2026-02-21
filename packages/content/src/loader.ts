import type { TwitchAudit, SiteConfig, Shoutout, SiteContent } from "./schema";
import auditData from "../twitch.audit.json";
import siteConfig from "../site.config.json";
import shoutoutsData from "../shoutouts.json";

const audit = auditData as TwitchAudit;
const config = siteConfig as SiteConfig;
const manualShoutouts = shoutoutsData as Shoutout[];

export function getSiteContent(): SiteContent {
  const schedule =
    config.schedule &&
    (config.schedule.rawText || (config.schedule.structured && config.schedule.structured.length > 0))
      ? config.schedule
      : audit.schedule;

  const seenUrls = new Set(audit.shoutouts.map((s) => s.url));
  const mergedShoutouts = [
    ...audit.shoutouts,
    ...manualShoutouts.filter((s) => !seenUrls.has(s.url)),
  ];

  const bio = config.customBio ?? audit.channel.bio;

  return {
    channel: { ...audit.channel, bio },
    panels: audit.panels,
    socials: audit.socials,
    supportLinks: audit.supportLinks,
    schedule,
    shoutouts: mergedShoutouts,
    lastUpdated: audit.lastUpdated,
  };
}
