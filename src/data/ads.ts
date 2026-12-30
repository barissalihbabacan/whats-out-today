import type { AdPlacement } from "@/enums/AdPlacement";
import type { Ad } from "@/types/Ad";

/** The ads that run now. A place without one invites sponsors or stays empty. */
export const ads: Readonly<Partial<Record<AdPlacement, Ad>>> = {};
