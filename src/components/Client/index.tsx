'use client';

import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useFormState } from '@/hooks';
import { useSubmitRequest } from '@/hooks/client/useSubmitRequest';
import BodyEditor from './BodyEditor';
import CodeGenerator from './CodeGenerator';
import HeadersEditor from './HeadersEditor';
import MethodSelector from './MethodSelector';
import ResponseViewer from './ResponseViewer';
import SendRequestButton from './SendRequestButton';
import UrlInput from './UrlInput';
import type { RestRequest } from '@/types';

export default function ClientPage() {
  const t = useTranslations('ClientPage');
  const { method, url, headers, body, setMethod, setUrl, setBody, addHeader, updateHeader, deleteHeader } =
    useFormState();
  const requestData: RestRequest<string> = {
    url: url,
    method: method,
    headers: Object.fromEntries(headers.map((header) => [header.key, header.value])),
    body: body,
  };
  const { response, loading, handleSendRequest } = useSubmitRequest();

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
              <SendRequestButton
                isLoading={loading}
                disabled={!url.trim()}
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
            <BodyEditor value={body} onChange={setBody} />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <CodeGenerator requestData={requestData} />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ResponseViewer data={response?.data || ''} status={response?.status} msg={response?.statusText || ''} />
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
