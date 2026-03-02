import { Suspense } from "react";
import { getSiteContent } from "@jackypoowoo/content";
import {
  CollageHero,
  GlassCard,
  Button,
  DoodleDivider,
} from "@jackypoowoo/ui";
import {
  TwitchModule,
  TwitchModuleSkeleton,
} from "../_components/TwitchModule";

const FALLBACK_SOCIALS = [
  { platform: "Twitch", url: "https://www.twitch.tv/jackypoowoo" },
  { platform: "Discord", url: "https://discord.gg/jackypoowoo" },
];

export default function AboutPage() {
  const { channel, panels, socials } = getSiteContent();

  const displaySocials = socials.length > 0 ? socials : FALLBACK_SOCIALS;
  const tagline = channel.bio.length > 120
    ? channel.bio.slice(0, 120).trimEnd() + "…"
    : channel.bio;

  return (
    <div className="flex flex-col gap-10 py-10 px-4 sm:px-6 max-w-4xl mx-auto pb-24 md:pb-10">
      {/* Section A — Hero */}
      <section className="flex flex-col items-center">
        <CollageHero
          src="/hero/collage.png"
          alt="JackyPooWoo collage hero"
          framed
          className="max-w-2xl mx-auto w-full"
        />
        <div className="text-center mt-6 flex flex-col items-center gap-4">
          <h1 className="font-fredoka font-bold text-4xl md:text-5xl text-inkDark">
            {channel.displayName}
          </h1>
          <p className="text-inkDark/80 leading-relaxed text-lg max-w-prose">
            {tagline}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              variant="primary"
              href="https://twitch.tv/jackypoowoo"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on Twitch
            </Button>
            <Button variant="ghost" href="#about-teaser">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Section B — Twitch Module */}
      <Suspense fallback={<TwitchModuleSkeleton />}>
        <TwitchModule channel={channel} />
      </Suspense>

      {/* Section C — About Teaser */}
      <section id="about-teaser">
        <GlassCard className="p-6 sm:p-8">
          <h2 className="font-fredoka font-semibold text-2xl md:text-3xl text-inkDark mb-3">
            About JackyPooWoo
          </h2>
          <p className="text-inkDark/80 leading-relaxed text-lg max-w-prose mb-4">
            {channel.bio}
          </p>
          <div className="mb-6">
            <Button variant="ghost" href="#about-panels">
              Read more &darr;
            </Button>
          </div>

          {panels.length > 0 ? (
            <div id="about-panels" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {panels.map((panel) => (
                <GlassCard key={panel.title} hoverLift className="p-4">
                  <h2 className="font-fredoka font-semibold text-xl text-inkDark mb-2">
                    {panel.title}
                  </h2>
                  <p className="text-inkDark/80 text-sm leading-relaxed">
                    {panel.body}
                  </p>
                  {panel.links.length > 0 && (
                    <ul className="mt-3 space-y-1">
                      {panel.links.map((link) => (
                        <li key={link.url}>
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-clay underline underline-offset-2 text-sm hover:opacity-80 transition-opacity"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </GlassCard>
              ))}
            </div>
          ) : (
            <div id="about-panels" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <GlassCard hoverLift className="p-4">
                <h2 className="font-fredoka font-semibold text-xl text-inkDark mb-2">
                  About the Stream
                </h2>
                <p className="text-inkDark/70 text-sm leading-relaxed">
                  More details coming soon &mdash; stay tuned!
                </p>
              </GlassCard>
              <GlassCard hoverLift className="p-4">
                <h2 className="font-fredoka font-semibold text-xl text-inkDark mb-2">
                  Community
                </h2>
                <p className="text-inkDark/70 text-sm leading-relaxed">
                  Join the community on Discord and follow on Twitch for stream
                  announcements.
                </p>
              </GlassCard>
            </div>
          )}
        </GlassCard>
      </section>

      {/* Section D — Doodle Divider */}
      <DoodleDivider variant="wave" />

      {/* Section E — Social Links Row */}
      <div className="flex flex-wrap justify-center gap-3">
        {displaySocials.map((social) => (
          <Button
            key={social.url}
            variant={social.platform === "Twitch" ? "primary" : "secondary"}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {social.platform}
          </Button>
        ))}
      </div>
    </div>
  );
}
