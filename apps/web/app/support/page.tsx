import { getSiteContent } from "@jackypoowoo/content";
import {
  PaperSection,
  StickerCard,
  DoodleDivider,
} from "@jackypoowoo/ui";

export default function SupportPage() {
  const { supportLinks } = getSiteContent();

  return (
    <div className="flex flex-col gap-8 py-8 px-4 max-w-3xl mx-auto">
      <PaperSection torn>
        <h1 className="font-fredoka text-3xl md:text-4xl text-inkDark mb-6">
          Support the Stream 💚
        </h1>

        <div className="flex flex-col gap-4">
          {supportLinks.length > 0 ? (
            supportLinks.map((link, i) => (
              <div key={link.url}>
                <StickerCard rotate={i % 2 === 0 ? 1.5 : -1.5}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-inkDark font-bold underline text-lg"
                  >
                    {link.label}
                  </a>
                </StickerCard>
                {i < supportLinks.length - 1 && (
                  <div className="my-4">
                    <DoodleDivider variant="arrow" />
                  </div>
                )}
              </div>
            ))
          ) : (
            <>
              <StickerCard rotate={1.5}>
                <a
                  href="https://www.twitch.tv/jackypoowoo/subscribe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inkDark font-bold underline text-lg"
                >
                  Subscribe on Twitch
                </a>
              </StickerCard>
              <div className="my-2">
                <DoodleDivider variant="arrow" />
              </div>
              <StickerCard rotate={-1.5}>
                <span className="text-inkDark font-bold text-lg">
                  Donate via Streamlabs
                </span>
                <p className="text-inkDark/60 text-sm mt-1">Link coming soon</p>
              </StickerCard>
              <div className="my-2">
                <DoodleDivider variant="arrow" />
              </div>
              <StickerCard rotate={1.5}>
                <a
                  href="/shop"
                  className="text-inkDark font-bold underline text-lg"
                >
                  Merch → Shop
                </a>
              </StickerCard>
            </>
          )}
        </div>
      </PaperSection>
    </div>
  );
}
