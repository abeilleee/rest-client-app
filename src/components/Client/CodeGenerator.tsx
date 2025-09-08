'use client';

import { ExpandMore } from '@mui/icons-material';
import { Accordion, AccordionDetails, AccordionSummary, Box, Paper, Tab, Tabs, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { LANGUAGES } from './constants';

export default function CodeGenerator() {
  const [tabValue, setTabValue] = useState(0);
  const t = useTranslations('ClientPage');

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
          <Box
            component="pre"
            sx={{
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              overflow: 'auto',
            }}
          />
        </Paper>
      </AccordionDetails>
    </Accordion>
  );
}
