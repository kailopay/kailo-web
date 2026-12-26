import { readFile } from 'node:fs/promises';

const LINK_PATTERN =
  /email verification link.*email=([^\s]+).*link="([^"]+)"|email verification link.*"email":"([^"]+)".*"link":"([^"]+)"/;

export function workerLogPath(): string {
  return process.env.VERIFY_WORKER_LOG ?? '/tmp/kailo-worker.log';
}

export async function waitForVerificationLink(
  email: string,
  options: { timeoutMs?: number; logPath?: string } = {},
): Promise<string> {
  const timeoutMs = options.timeoutMs ?? 20_000;
  const logPath = options.logPath ?? workerLogPath();
  const deadline = Date.now() + timeoutMs;
  let lastError = `no verification link for ${email} in ${logPath}`;

  while (Date.now() < deadline) {
    try {
      const text = await readFile(logPath, 'utf8');
      const matches = [...text.matchAll(new RegExp(LINK_PATTERN, 'g'))];
      for (let index = matches.length - 1; index >= 0; index -= 1) {
        const match = matches[index];
        const foundEmail = match[1] ?? match[3];
        const link = match[2] ?? match[4];
        if (foundEmail === email && link) {
          return link;
        }
      }
    } catch (error) {
      lastError = error instanceof Error ? error.message : String(error);
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(
    `Timed out waiting for a console verification link for ${email}: ${lastError}. Start the worker with EMAIL_PROVIDER=console and set VERIFY_WORKER_LOG.`,
  );
}
