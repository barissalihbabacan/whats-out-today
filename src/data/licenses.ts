import { License } from "@/enums/License";
import type { LicenseInfo } from "@/types/LicenseInfo";

export const licenses: Readonly<Record<License, LicenseInfo>> = {
  [License.Attribution25]: {
    name: "CC BY 2.5",
    url: "https://creativecommons.org/licenses/by/2.5/",
  },
  [License.Attribution30]: {
    name: "CC BY 3.0",
    url: "https://creativecommons.org/licenses/by/3.0/",
  },
  [License.ShareAlike40]: {
    name: "CC BY-SA 4.0",
    url: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};
