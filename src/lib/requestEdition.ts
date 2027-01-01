import { repositoryUrl } from "@/lib/repositoryUrl";
import type { SchedulerEnv } from "@/types/SchedulerEnv";

/** Asks GitHub to run publish.yml, because GitHub's own schedule skips most of its runs. */
export async function requestEdition({ GITHUB_TOKEN: token }: SchedulerEnv): Promise<void> {
  if (token === undefined) {
    throw new Error("The GITHUB_TOKEN secret is missing, so no edition could be started.");
  }

  const repository = new URL(repositoryUrl).pathname;
  const response = await fetch(`https://api.github.com/repos${repository}/actions/workflows/publish.yml/dispatches`, {
    method: "POST",
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${token}`,
      "user-agent": "whats-out-today-scheduler",
      "x-github-api-version": "2026-03-10",
    },
    body: JSON.stringify({ ref: "main" }),
  });

  if (!response.ok) {
    throw new Error(`GitHub did not start the edition: ${String(response.status)} ${await response.text()}`);
  }
}
