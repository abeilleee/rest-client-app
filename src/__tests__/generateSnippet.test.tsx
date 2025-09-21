import { convert } from 'postman-code-generators';
import { Request } from 'postman-collection';
import { generateSnippet } from '@/utils/generateSnippet';
import type { GenerateSnippetOptions } from '@/utils/generateSnippet';

jest.mock('postman-code-generators', () => ({
  convert: jest.fn(),
}));

describe('generateSnippet', () => {
  it('resolves with a snippet', async () => {
    (convert as jest.Mock).mockImplementation(
      (
        _lang: string,
        _variant: string,
        _req: Request,
        _opts: object,
        callback: (err: Error | null, snippet: string | null) => void,
      ) => {
        callback(null, 'MOCK_SNIPPET');
      },
    );

    const options: GenerateSnippetOptions<'javascript'> = {
      url: 'https://example.com',
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ test: 1 }),
      language: 'javascript',
      variant: 'Fetch',
    };

    const snippet = await generateSnippet(options);
    expect(snippet).toBe('MOCK_SNIPPET');

    expect(convert).toHaveBeenCalled();

    type ConvertMockCall = [string, string, Request, object, (err: Error | null, snippet: string | null) => void];
    const mockCalls = (convert as jest.Mock).mock.calls as ConvertMockCall[];
    const requestArg = mockCalls[0][2];
    expect(requestArg).toBeInstanceOf(Request);
    expect(requestArg.url.toString()).toBe(options.url);
  });

  it('rejects when convert returns an error', async () => {
    (convert as jest.Mock).mockImplementation(
      (
        _lang: string,
        _variant: string,
        _req: Request,
        _opts: object,
        callback: (err: Error | null, snippet: string | null) => void,
      ) => {
        callback(new Error('fail'), null);
      },
    );

    const options: GenerateSnippetOptions<'javascript'> = {
      url: 'https://example.com',
      language: 'javascript',
      variant: 'Fetch',
    };

    await expect(generateSnippet(options)).rejects.toThrow('fail');
  });
});
