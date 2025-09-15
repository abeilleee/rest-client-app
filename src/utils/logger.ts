import fs from 'fs';
import path from 'path';

const LOG_DIR = path.resolve(process.cwd(), 'logs');
const LOG_FILE = path.join(LOG_DIR, 'server-errors.log');

export async function logServerError(error: unknown, context?: string) {
  try {
    if (!fs.existsSync(LOG_DIR)) {
      fs.mkdirSync(LOG_DIR, { recursive: true });
    }

    const timestamp = new Date().toISOString();
    const errorMessage = error instanceof Error ? error.stack || error.message : String(error);

    const logEntry = `[${timestamp}]${context ? ` [${context}]` : ''} ${errorMessage}\n`;

    await fs.promises.appendFile(LOG_FILE, logEntry, 'utf8');
  } catch {
    /* empty */
  }
}
