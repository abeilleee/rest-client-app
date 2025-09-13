import { convert } from 'postman-code-generators';
import { Request } from 'postman-collection';
import type { CodegenOptions, LanguageKey, VariantKey } from 'postman-code-generators';

export interface GenerateSnippetOptions<L extends LanguageKey> {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  body?: unknown;
  language: L;
  variant: VariantKey<L>;
}

export function generateSnippet<L extends LanguageKey>({
  url,
  method,
  headers = {},
  body,
  language,
  variant,
}: GenerateSnippetOptions<L>): Promise<string> {
  return new Promise((resolve, reject) => {
    const request = new Request({
      url,
      method,
      header: Object.entries(headers).map(([key, value]) => ({ key, value })),
      body: body
        ? {
            mode: 'raw',
            raw: JSON.stringify(body, null, 2),
          }
        : undefined,
    });

    const options: CodegenOptions = {
      indentCount: 2,
      indentType: 'Space',
      trimRequestBody: true,
      followRedirect: true,
    };

    convert(language, variant, request, options, (error, snippet) => {
      if (error) {
        reject(error);
        return;
      }
      if (!snippet) {
        reject(new Error('No snippet was generated'));
        return;
      }
      resolve(snippet);
    });
  });
}
