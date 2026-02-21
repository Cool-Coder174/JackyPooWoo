export interface PanelLink {
  label: string;
  url: string;
}

export interface Panel {
  title: string;
  body: string;
  links: PanelLink[];
}

export interface Social {
  platform: string;
  url: string;
}

export interface SupportLink {
  label: string;
  url: string;
}

export interface ScheduleEntry {
  day: string;
  start: string;
  end: string;
  timezone: string;
}

export interface Schedule {
  rawText?: string;
  structured?: ScheduleEntry[];
}

export interface Shoutout {
  name: string;
  url: string;
  note?: string;
}

export interface Channel {
  handle: string;
  displayName: string;
  bio: string;
  profileImageUrl?: string;
  bannerUrl?: string;
}

export interface TwitchAudit {
  channel: Channel;
  panels: Panel[];
  socials: Social[];
  supportLinks: SupportLink[];
  schedule: Schedule;
  shoutouts: Shoutout[];
  lastUpdated: string;
}

export interface SiteConfig {
  schedule?: Schedule;
  customBio?: string;
}

export interface SiteContent {
  channel: Channel;
  panels: Panel[];
  socials: Social[];
  supportLinks: SupportLink[];
  schedule: Schedule;
  shoutouts: Shoutout[];
  lastUpdated: string;
}
