import type { Header } from '@/components/Client/HeadersEditor';

export const transformHeadersToObj = (headers: Header[]) => {
  return Object.fromEntries(
    headers.filter(({ key, value }) => key !== '' && value !== '').map((header) => [header.key, header.value]),
  );
};

export const transformHeadersToInitialArray = (headers: Record<string, string>) => {
  return Object.entries(headers).map(([key, value]) => ({
    id: crypto.randomUUID(),
    key,
    value,
  }));
};
