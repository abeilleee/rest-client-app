import { useCallback, useState } from 'react';
import { HEADER_INITIAL_VALUES } from '@/components/Client/constants';
import type { FieldType, Header } from '@/components/Client/HeadersEditor';

export const useHeaders = (decodedHeaders: Header[] = []) => {
  const [headers, setHeaders] = useState<Header[]>(
    decodedHeaders.length > 0 ? decodedHeaders : [HEADER_INITIAL_VALUES],
  );

  const addHeader = useCallback(() => {
    setHeaders([...headers, { ...HEADER_INITIAL_VALUES, id: crypto.randomUUID() }]);
  }, [headers]);

  const updateHeader = useCallback(
    (id: string, field: FieldType, newValue: string) => {
      setHeaders(headers.map((header) => (header.id === id ? { ...header, [field]: newValue } : header)));
    },
    [headers],
  );

  const deleteHeader = useCallback(
    (id: string) => {
      setHeaders(headers.filter((header) => header.id !== id));
    },
    [headers],
  );

  return {
    headers,
    addHeader,
    updateHeader,
    deleteHeader,
    setHeaders,
  };
};
