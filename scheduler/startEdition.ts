import { requestEdition } from "../src/lib/requestEdition";
import type { Scheduler } from "../src/types/Scheduler";

const scheduler: Scheduler = {
  scheduled: (_moment, env) => requestEdition(env),
};

export default scheduler;
