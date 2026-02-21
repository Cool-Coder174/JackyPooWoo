import {
  PaperSection,
  StickerCard,
  DoodleDivider,
} from "@jackypoowoo/ui";

export default function ShopPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 px-4">
      <PaperSection torn>
        <div className="flex flex-col items-center gap-8 py-8">
          <DoodleDivider variant="sparkle" />

          <StickerCard rotate={-2} className="max-w-md w-full text-center">
            <h1 className="font-fredoka text-4xl md:text-5xl text-inkDark mb-4">
              COMING SOON
            </h1>
            <p className="text-inkDark text-lg mb-4">
              The shop is being stocked. Check back soon! 🛒
            </p>
            <DoodleDivider variant="wave" />
          </StickerCard>

          <DoodleDivider variant="sparkle" />
        </div>
      </PaperSection>
    </div>
  );
}
