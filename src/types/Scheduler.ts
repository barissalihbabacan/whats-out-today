import type { SchedulerEnv } from "@/types/SchedulerEnv";

/** What Cloudflare calls when it is time. An error marks that run as failed in the dashboard. */
export type Scheduler = {
  readonly scheduled: (moment: unknown, env: SchedulerEnv) => Promise<void>;
};
