declare module 'postman-code-generators' {
  import type { Request } from 'postman-collection';

  export interface CodegenOptions {
    indentCount?: number;
    indentType?: 'Space' | 'Tab';
    trimRequestBody?: boolean;
    followRedirect?: boolean;
  }

  export type CodegenCallback = (err: Error | null, snippet?: string) => void;

  export const codegenLanguages: readonly [
    {
      key: 'csharp';
      label: string;
      syntax_mode: string;
      variants: readonly [{ key: 'HttpClient' }, { key: 'RestSharp' }];
    },
    { key: 'curl'; label: string; syntax_mode: string; variants: readonly [{ key: 'cURL' }] },
    { key: 'dart'; label: string; syntax_mode: string; variants: readonly [{ key: 'dio' }, { key: 'http' }] },
    { key: 'go'; label: string; syntax_mode: string; variants: readonly [{ key: 'Native' }] },
    { key: 'http'; label: string; syntax_mode: string; variants: readonly [{ key: 'HTTP' }] },
    { key: 'java'; label: string; syntax_mode: string; variants: readonly [{ key: 'OkHttp' }, { key: 'Unirest' }] },
    {
      key: 'javascript';
      label: string;
      syntax_mode: string;
      variants: readonly [{ key: 'Fetch' }, { key: 'jQuery' }, { key: 'XHR' }];
    },
    { key: 'kotlin'; label: string; syntax_mode: string; variants: readonly [{ key: 'Okhttp' }] },
    { key: 'c'; label: string; syntax_mode: string; variants: readonly [{ key: 'libcurl' }] },
    {
      key: 'nodejs';
      label: string;
      syntax_mode: string;
      variants: readonly [{ key: 'Axios' }, { key: 'Native' }, { key: 'Request' }, { key: 'Unirest' }];
    },
    { key: 'objective-c'; label: string; syntax_mode: string; variants: readonly [{ key: 'NSURLSession' }] },
    { key: 'ocaml'; label: string; syntax_mode: string; variants: readonly [{ key: 'Cohttp' }] },
    {
      key: 'php';
      label: string;
      syntax_mode: string;
      variants: readonly [{ key: 'cURL' }, { key: 'Guzzle' }, { key: 'HTTP_Request2' }, { key: 'pecl_http' }];
    },
    { key: 'powershell'; label: string; syntax_mode: string; variants: readonly [{ key: 'RestMethod' }] },
    {
      key: 'python';
      label: string;
      syntax_mode: string;
      variants: readonly [{ key: 'http.client' }, { key: 'Requests' }];
    },
    { key: 'r'; label: string; syntax_mode: string; variants: readonly [{ key: 'httr' }, { key: 'RCurl' }] },
    { key: 'ruby'; label: string; syntax_mode: string; variants: readonly [{ key: 'Net::HTTP' }] },
    { key: 'rust'; label: string; syntax_mode: string; variants: readonly [{ key: 'reqwest' }] },
    { key: 'shell'; label: string; syntax_mode: string; variants: readonly [{ key: 'Httpie' }, { key: 'wget' }] },
    { key: 'swift'; label: string; syntax_mode: string; variants: readonly [{ key: 'URLSession' }] },
  ];

  export type LanguageKey = (typeof codegenLanguages)[number]['key'];

  export type VariantKey<L extends LanguageKey> = Extract<
    (typeof codegenLanguages)[number],
    { key: L }
  >['variants'][number]['key'];

  export function convert<L extends LanguageKey>(
    language: L,
    variant: VariantKey<L>,
    request: Request,
    options: CodegenOptions,
    callback: CodegenCallback,
  ): void;

  export function getLanguageList(): typeof codegenLanguages;
}
