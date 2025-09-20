'use client';

import MonacoEditor from '@monaco-editor/react';
import { FormatAlignLeft } from '@mui/icons-material';
import { Box, Button, Paper, Tab, Tabs, TextField, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useCallback, useRef, useState } from 'react';
import RocketLoader from '@/components/RocketLoader';
import { TABS_LABEL } from './constants';
import type * as monaco from 'monaco-editor';

type BodyEditorProps = {
  value: string;
  onChange: (value: string) => void;
  setCurrentBody: (value: string) => void;
};

export default function BodyEditor({ value, onChange, setCurrentBody }: BodyEditorProps) {
  const [tabValue, setTabValue] = useState(0);
  const t = useTranslations('ClientPage');
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  const handleEditorDidMount = useCallback((editor: monaco.editor.IStandaloneCodeEditor) => {
    editorRef.current = editor;
  }, []);

  const handlePrettify = async () => {
    if (editorRef.current) {
      await editorRef.current.getAction('editor.action.formatDocument')?.run();
    }
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value);
    setCurrentBody(JSON.stringify(event.target.value));
  };

  const handleEditorChange = (newValue: string | undefined) => {
    if (newValue) {
      onChange(newValue);
      setCurrentBody(newValue);
    }
  };

  return (
    <Paper variant="outlined">
      <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
        <Typography variant="h6">{t('bodyEditorTitle')}</Typography>
        {tabValue === 0 && (
          <Button startIcon={<FormatAlignLeft />} onClick={() => void handlePrettify()} variant="outlined" size="small">
            {t('prettify')}
          </Button>
        )}
      </Box>
      <Tabs
        value={tabValue}
        onChange={(_, idx: number) => {
          setTabValue(idx);
        }}
      >
        {TABS_LABEL.map((label, idx) => (
          <Tab key={idx} label={label} />
        ))}
      </Tabs>
      <Box p={2}>
        {tabValue === 0 ? (
          <MonacoEditor
            height="300px"
            onMount={handleEditorDidMount}
            language="json"
            theme="vs"
            value={value}
            onChange={handleEditorChange}
            loading={<RocketLoader />}
            options={{
              selectOnLineNumbers: true,
              roundedSelection: false,
              readOnly: false,
              cursorStyle: 'line',
              automaticLayout: true,
              wordWrap: 'on',
              wordWrapColumn: 80,
              wrappingIndent: 'indent',
              formatOnType: true,
              formatOnPaste: true,
              autoClosingBrackets: 'always',
            }}
          />
        ) : (
          <TextField
            fullWidth
            multiline
            minRows={8}
            maxRows={12}
            value={value}
            onChange={handleTextChange}
            placeholder={t('bodyPlaceholder')}
          />
        )}
      </Box>
    </Paper>
  );
}
