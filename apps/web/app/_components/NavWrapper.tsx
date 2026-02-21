"use client";

import { usePathname } from "next/navigation";
import { StickerNav } from "@jackypoowoo/ui";

export function NavWrapper() {
  const pathname = usePathname();
  const active = pathname.split("/")[1] || "about";

  return <StickerNav active={active} />;
}
