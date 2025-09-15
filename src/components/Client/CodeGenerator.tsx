'use client';

import { ExpandMore } from '@mui/icons-material';
import { Accordion, AccordionDetails, AccordionSummary, Paper, Tab, Tabs, Typography } from '@mui/material';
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
  const { generatedCode, languageSyntax } = useCodeGenerator({ requestData, tabValue });

  return (
    <Accordion>
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Typography> {t('generatedCode')}</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Tabs
          value={tabValue}
          variant="scrollable"
          allowScrollButtonsMobile
          onChange={(_, idx: number) => {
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
    </Accordion>
  );
}
