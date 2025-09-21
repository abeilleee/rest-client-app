import fs from 'fs';
import path from 'path';
import { logServerError } from '@/utils/logger';

jest.mock('fs', () => ({
  existsSync: jest.fn(),
  mkdirSync: jest.fn(),
  promises: {
    appendFile: jest.fn(),
  },
}));

describe('logServerError', () => {
  const LOG_DIR = path.resolve(process.cwd(), 'logs');
  const LOG_FILE = path.join(LOG_DIR, 'server-errors.log');

  beforeEach(() => {
    jest.clearAllMocks();
    (fs.existsSync as jest.Mock).mockReturnValue(true);
  });

  it('calls appendFile with the error message', async () => {
    const error = new Error('Test error');
    const context = 'TEST_CONTEXT';

    await logServerError(error, context);

    const appendFileMock = fs.promises.appendFile as jest.MockedFunction<typeof fs.promises.appendFile>;
    expect(appendFileMock).toHaveBeenCalledTimes(1);

    const logArg = appendFileMock.mock.calls[0][1] as string;
    expect(logArg).toContain('Test error');
    expect(logArg).toContain(context);
  });

  it('creates the directory if it does not exist', async () => {
    (fs.existsSync as jest.Mock).mockReturnValue(false);
    const error = 'Simple error';

    await logServerError(error);

    expect(fs.mkdirSync).toHaveBeenCalledWith(LOG_DIR, { recursive: true });

    const appendFileMock = fs.promises.appendFile as jest.MockedFunction<typeof fs.promises.appendFile>;
    expect(appendFileMock).toHaveBeenCalledWith(LOG_FILE, expect.stringContaining('Simple error'), 'utf8');
  });
});
