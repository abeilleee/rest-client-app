import { Editor } from '@monaco-editor/react';
import { useTranslations } from 'next-intl';
import RocketLoader from '@/components/RocketLoader';
import { SPACE } from './constants';

type ResponseEditor = {
  data: unknown;
};

export default function ResponseEditor({ data }: ResponseEditor) {
  const t = useTranslations('ClientPage');

  const getEditorValue = () => {
    if (!data) return t('noResponseMessage');

    try {
      return JSON.stringify(data, null, SPACE);
    } catch {
      return JSON.stringify(data);
    }
  };

  const getLanguage = () => {
    if (!data) return 'plaintext';

    try {
      JSON.parse(JSON.stringify(data));
      return 'json';
    } catch {
      return 'plaintext';
    }
  };

  return (
    <Editor
      height="100%"
      language={getLanguage()}
      value={getEditorValue()}
      theme="vs"
      loading={<RocketLoader />}
      options={{
        readOnly: true,
        minimap: { enabled: false },
        lineNumbers: 'on',
        scrollBeyondLastLine: false,
        fontSize: 14,
        fontFamily: 'Consolas, "Courier New", monospace',
        wordWrap: 'on',
        automaticLayout: true,
        scrollbar: {
          vertical: 'auto',
          horizontal: 'auto',
        },
        lineDecorationsWidth: 0,
        lineNumbersMinChars: 3,
        folding: true,
        foldingHighlight: true,
        showFoldingControls: 'always',
        matchBrackets: 'always',
        renderLineHighlight: 'all',
        selectionHighlight: true,
        renderValidationDecorations: 'off',
        overviewRulerBorder: false,
        hideCursorInOverviewRuler: true,
      }}
    />
  );
}
