import { getSiteContent } from "@jackypoowoo/content";
import {
  PaperSection,
  StickerCard,
  DoodleDivider,
} from "@jackypoowoo/ui";

const ROTATIONS = [-2, 1.5, -1, 2.5, -1.5];

export default function ShoutoutPage() {
  const { shoutouts } = getSiteContent();

  return (
    <div className="flex flex-col gap-8 py-8 px-4 max-w-5xl mx-auto">
      <PaperSection>
        <h1 className="font-fredoka text-3xl md:text-4xl text-inkDark mb-4">
          Shoutouts 🌟
        </h1>

        <DoodleDivider variant="sparkle" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {shoutouts.map((shoutout, i) => (
            <StickerCard
              key={shoutout.url}
              rotate={ROTATIONS[i % ROTATIONS.length]}
            >
              <h2 className="font-bold text-inkDark text-lg mb-1">
                {shoutout.name}
              </h2>
              {shoutout.note && (
                <p className="text-inkDark text-sm mb-2 leading-relaxed">
                  {shoutout.note}
                </p>
              )}
              <a
                href={shoutout.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-clay underline text-sm"
              >
                Check them out →
              </a>
            </StickerCard>
          ))}
        </div>
      </PaperSection>
    </div>
  );
}
