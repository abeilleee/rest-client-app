'use client';

import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import BodyEditor from './BodyEditor';
import CodeGenerator from './CodeGenerator';
import { HEADER_INITIAL_VALUES, METHODS } from './constants';
import HeadersEditor from './HeadersEditor';
import MethodSelector from './MethodSelector';
import ResponseViewer from './ResponseViewer';
import SendRequestButton from './SendRequestButton';
import UrlInput from './UrlInput';
import type { FieldType, Header } from './HeadersEditor';

const mockResponse = {
  status: 200,
  message: 'OK',
  data: 'data',
};

export default function ClientPage() {
  const [method, setMethod] = useState(METHODS.GET);
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState<Header[]>([HEADER_INITIAL_VALUES]);
  const [body, setBody] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations('ClientPage');

  const handleSendRequest = () => {
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const addHeader = () => {
    setHeaders([...headers, { ...HEADER_INITIAL_VALUES, id: crypto.randomUUID() }]);
  };

  const updateHeader = (id: string, field: FieldType, newValue: string) => {
    setHeaders(headers.map((header) => (header.id === id ? { ...header, [field]: newValue } : header)));
  };

  const deleteHeader = (id: string) => {
    setHeaders(headers.filter((header) => header.id !== id));
  };

  return (
    <Container maxWidth="xl" sx={{ p: 3, flex: 1 }}>
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          {t('title')}
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Box display="flex" gap={2} mt={1} alignItems="flex-start" sx={{ minHeight: 77 }}>
              <MethodSelector value={method} onChange={setMethod} />
              <UrlInput value={url} onChange={setUrl} />
              <SendRequestButton isLoading={isLoading} disabled={!url.trim} onClick={handleSendRequest} />
            </Box>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <HeadersEditor
              headers={headers}
              onAddHeader={addHeader}
              onUpdateHeader={updateHeader}
              onDeleteHeader={deleteHeader}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <BodyEditor value={body} onChange={setBody} />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <CodeGenerator />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ResponseViewer data={mockResponse.data} status={mockResponse.status} msg={mockResponse.message} />
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
