'use client';

import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useMemo, useState } from 'react';
import {
  BodyEditor,
  CodeGenerator,
  HeadersEditor,
  MethodSelector,
  ResponseViewer,
  SendRequestButton,
  UrlInput,
} from '@/components/Client';
import { useFormState, useSubmitRequest } from '@/hooks';
import { isEmptyObject, transformHeadersToObj } from '@/utils';
import type { RestRequest } from '@/types';

export default function ClientPage() {
  const t = useTranslations('ClientPage');
  const {
    currentMethod,
    currentRequestUrl,
    headers,
    body,
    setCurrentMethod,
    setCurrentRequestUrl,
    setBody,
    addHeader,
    updateHeader,
    deleteHeader,
  } = useFormState();
  const [currentBody, setCurrentBody] = useState(body);
  const { response, loading, handleSendRequest } = useSubmitRequest();
  const transformedHeaders = transformHeadersToObj(headers);

  const requestData: RestRequest = useMemo(
    () => ({
      url: currentRequestUrl,
      method: currentMethod,
      headers: isEmptyObject(transformedHeaders) ? {} : transformedHeaders,
      body: currentBody,
    }),
    [currentRequestUrl, currentMethod, transformedHeaders, currentBody],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        const activeElement = document.activeElement;
        const isFocused = activeElement instanceof HTMLTextAreaElement;

        if (!isFocused) {
          event.preventDefault();
          void handleSendRequest(requestData);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleSendRequest, requestData]);

  return (
    <Container maxWidth="xl" sx={{ p: 3, flex: 1 }}>
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          {t('title')}
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Box display="flex" gap={2} mt={1} alignItems="flex-start" sx={{ minHeight: 77 }}>
              <MethodSelector value={currentMethod} onChange={setCurrentMethod} />
              <UrlInput value={currentRequestUrl} onChange={setCurrentRequestUrl} />
              <SendRequestButton
                isLoading={loading}
                disabled={!currentRequestUrl.trim()}
                onClick={() => {
                  void handleSendRequest(requestData);
                }}
              />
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
            <BodyEditor value={body} onChange={setBody} setCurrentBody={setCurrentBody} />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <CodeGenerator requestData={requestData} />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ResponseViewer
              data={response}
              status={response?.status}
              msg={response?.statusText || ''}
              loading={loading}
            />
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
