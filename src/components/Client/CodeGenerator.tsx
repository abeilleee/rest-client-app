'use client';

import CodeIcon from '@mui/icons-material/Code';
import { AccordionDetails, Box, Button, Paper, Tab, Tabs, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter';
import { docco } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import { useCodeGenerator } from '@/hooks';
import { LANGUAGES } from './constants';
import type { RestRequest } from '@/types';

type CodeGeneratorProps = {
  requestData: RestRequest;
};

export default function CodeGenerator({ requestData }: CodeGeneratorProps) {
  const [tabValue, setTabValue] = useState(0);
  const t = useTranslations('ClientPage');
  const { generatedCode, languageSyntax, getGeneratedCode, setGeneratedCode, setLanguageSyntax } = useCodeGenerator({
    requestData,
  });

  return (
    <Paper variant="outlined">
      <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
        <Typography variant="h6"> {t('generatedCode')}</Typography>
        <Button
          startIcon={<CodeIcon />}
          variant="outlined"
          size="small"
          onClick={() => {
            getGeneratedCode(tabValue);
          }}
        >
          {t('generateCode')}
        </Button>
      </Box>

      <AccordionDetails>
        <Tabs
          value={tabValue}
          variant="scrollable"
          allowScrollButtonsMobile
          onChange={(_, idx: number) => {
            setGeneratedCode(t('clickGenerateButton'));
            setLanguageSyntax('plaintext');
            setTabValue(idx);
          }}
        >
          {Object.values(LANGUAGES).map((lang, idx) => (
            <Tab key={lang} label={lang} value={idx} />
          ))}
        </Tabs>
        <Paper variant="outlined" sx={{ mt: 2, p: 2, bgcolor: '#f5f5f5' }}>
          <SyntaxHighlighter language={languageSyntax} style={docco}>
            {generatedCode}
          </SyntaxHighlighter>
        </Paper>
      </AccordionDetails>
    </Paper>
  );
}
