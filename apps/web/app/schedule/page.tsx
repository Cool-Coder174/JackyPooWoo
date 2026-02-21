import { getSiteContent } from "@jackypoowoo/content";
import {
  PaperSection,
  StickerCard,
} from "@jackypoowoo/ui";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function SchedulePage() {
  const { schedule } = getSiteContent();

  const hasStructured = schedule.structured && schedule.structured.length > 0;
  const hasRawText = !!schedule.rawText;

  return (
    <div className="flex flex-col gap-8 py-8 px-4 max-w-5xl mx-auto">
      <PaperSection torn>
        <h1 className="font-fredoka text-3xl md:text-4xl text-inkDark mb-6">
          Stream Schedule 📅
        </h1>

        {hasStructured ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {DAYS.map((day) => {
              const entry = schedule.structured!.find(
                (e) => e.day.toLowerCase() === day.toLowerCase()
              );
              return (
                <StickerCard key={day} rotate={0}>
                  <h2 className="font-fredoka text-sm text-inkDark mb-1">
                    {day}
                  </h2>
                  {entry ? (
                    <p className="text-inkDark text-xs leading-relaxed">
                      {entry.start} – {entry.end}
                      <br />
                      <span className="text-clay text-[10px]">{entry.timezone}</span>
                    </p>
                  ) : (
                    <p className="text-inkDark/50 text-xs italic">Off</p>
                  )}
                </StickerCard>
              );
            })}
          </div>
        ) : hasRawText ? (
          <div className="flex flex-col items-center gap-4">
            <StickerCard rotate={-1}>
              <p className="text-inkDark text-lg leading-relaxed whitespace-pre-wrap">
                {schedule.rawText}
              </p>
            </StickerCard>
            <p className="text-inkDark/60 text-xs text-center">
              Edit <code className="bg-cardboard-paper px-1 rounded">packages/content/site.config.json</code> to set a structured schedule.
            </p>
          </div>
        ) : (
          <StickerCard rotate={0}>
            <p className="text-inkDark text-lg text-center leading-relaxed">
              Schedule varies — follow on{" "}
              <a
                href="https://www.twitch.tv/jackypoowoo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-clay underline"
              >
                Twitch
              </a>{" "}
              or{" "}
              <a
                href="https://discord.gg/jackypoowoo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-clay underline"
              >
                Discord
              </a>{" "}
              for updates!
            </p>
          </StickerCard>
        )}
      </PaperSection>
    </div>
  );
}
