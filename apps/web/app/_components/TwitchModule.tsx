import { GlassCard, Button, SkeletonBlock } from "@jackypoowoo/ui";
import type { Channel } from "@jackypoowoo/content";

interface TwitchModuleProps {
  channel: Channel;
}

export function TwitchModule({ channel }: TwitchModuleProps) {
  const thumbnailSrc = channel.profileImageUrl || "/hero/collage.png";

  return (
    <GlassCard hoverLift className="p-4 sm:p-6" aria-label="Twitch channel preview">
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-inkDark/50">
          <span className="h-2 w-2 rounded-full bg-inkDark/30" />
          Offline
        </span>
      </div>

      <img
        src={thumbnailSrc}
        alt={`${channel.displayName} channel preview`}
        className="w-full aspect-video object-cover rounded-xl"
      />

      <div className="flex items-center justify-between mt-4">
        <span className="font-fredoka font-semibold text-lg text-inkDark">
          {channel.displayName}
        </span>
        <Button
          variant="primary"
          href="https://twitch.tv/jackypoowoo"
          target="_blank"
          rel="noopener noreferrer"
        >
          Watch Live &rarr;
        </Button>
      </div>
    </GlassCard>
  );
}

export function TwitchModuleSkeleton() {
  return (
    <GlassCard className="p-4 sm:p-6">
      <SkeletonBlock height={20} width={80} rounded="rounded-md" className="mb-3" />
      <SkeletonBlock height={220} rounded="rounded-xl" />
      <div className="flex items-center justify-between mt-4">
        <SkeletonBlock height={24} width={140} rounded="rounded-md" />
        <SkeletonBlock height={36} width={110} rounded="rounded-full" />
      </div>
    </GlassCard>
  );
}
