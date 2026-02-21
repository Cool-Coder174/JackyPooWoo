import { getSiteContent } from "@jackypoowoo/content";
import {
  CollageHero,
  PaperSection,
  DoodleDivider,
  StickerCard,
} from "@jackypoowoo/ui";

const FALLBACK_SOCIALS = [
  { platform: "Twitch", url: "https://www.twitch.tv/jackypoowoo" },
  { platform: "Discord", url: "https://discord.gg/jackypoowoo" },
];

export default function AboutPage() {
  const { channel, panels, socials } = getSiteContent();

  const displaySocials = socials.length > 0 ? socials : FALLBACK_SOCIALS;

  return (
    <div className="flex flex-col gap-10 py-10 px-4 sm:px-6 max-w-4xl mx-auto">
      <CollageHero
        src="/hero/collage.png"
        alt="JackyPooWoo collage hero"
        className="max-w-2xl mx-auto w-full"
      />

      <PaperSection torn>
        <h1 className="font-fredoka font-semibold text-3xl md:text-4xl text-inkDark mb-3">
          {channel.displayName}
        </h1>
        <p className="text-inkDark/80 leading-relaxed text-lg max-w-prose">
          {channel.bio}
        </p>
      </PaperSection>

      <DoodleDivider variant="sparkle" />

      {panels.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {panels.map((panel, i) => (
            <StickerCard key={panel.title} rotate={i % 2 === 0 ? 2 : -2}>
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
            </StickerCard>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <StickerCard rotate={-1.5}>
            <h2 className="font-fredoka font-semibold text-xl text-inkDark mb-2">
              About the Stream
            </h2>
            <p className="text-inkDark/70 text-sm leading-relaxed">
              More details coming soon &mdash; stay tuned!
            </p>
          </StickerCard>
          <StickerCard rotate={2}>
            <h2 className="font-fredoka font-semibold text-xl text-inkDark mb-2">
              Community
            </h2>
            <p className="text-inkDark/70 text-sm leading-relaxed">
              Join the community on Discord and follow on Twitch for stream
              announcements.
            </p>
          </StickerCard>
        </div>
      )}

      <DoodleDivider variant="wave" />

      <div className="flex flex-wrap justify-center gap-3">
        {displaySocials.map((social) => (
          <a
            key={social.url}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-cardboard-paper text-inkDark font-bold text-sm px-5 py-2.5 rounded-lg border-2 border-inkDark shadow-[2px_2px_0px_#1A1208] hover:shadow-[3px_3px_0px_#1A1208] hover:translate-x-[-1px] hover:translate-y-[-1px] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
          >
            {social.platform}
          </a>
        ))}
      </div>
    </div>
  );
}
