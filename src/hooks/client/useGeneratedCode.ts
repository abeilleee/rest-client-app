import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { LANGUAGES } from '@/components/Client/constants';
import { useNotifications, useVariablesContext } from '@/hooks';
import { generateSnippet } from '@/utils/generateSnippet';
import type { RestRequest } from '@/types';
import type { GenerateSnippetOptions } from '@/utils/generateSnippet';
import type { LanguageKey, VariantKey } from 'postman-code-generators';

interface LanguageVariant {
  language: string;
  variant: string;
}

type LanguageMap = {
  [key in LANGUAGES]: LanguageVariant;
};

const languageMap: LanguageMap = {
  [LANGUAGES.CURL]: { language: 'curl', variant: 'cURL' },
  [LANGUAGES.JS_FETCH]: { language: 'javascript', variant: 'Fetch' },
  [LANGUAGES.JS_XHR]: { language: 'javascript', variant: 'XHR' },
  [LANGUAGES.NODE_JS]: { language: 'nodejs', variant: 'Native' },
  [LANGUAGES.PYTHON]: { language: 'python', variant: 'Requests' },
  [LANGUAGES.JAVA]: { language: 'java', variant: 'OkHttp' },
  [LANGUAGES['C#']]: { language: 'csharp', variant: 'HttpClient' },
  [LANGUAGES.GO]: { language: 'go', variant: 'Native' },
};

const getLanguageAndVariant = (tabValue: number): LanguageVariant => {
  const languageValue = Object.values(LANGUAGES)[tabValue];
  return languageMap[languageValue];
};

type UseCodeGeneratorProps = {
  requestData: RestRequest;
  tabValue: number;
};

export const useCodeGenerator = ({ requestData, tabValue }: UseCodeGeneratorProps) => {
  const [generatedCode, setGeneratedCode] = useState('');
  const [languageSyntax, setLanguageSyntax] = useState('curl');
  const { showError } = useNotifications();
  const { applyVariables, applyFormVariables } = useVariablesContext();
  const t = useTranslations('ClientPage');

  useEffect(() => {
    if (!requestData.url) {
      setGeneratedCode(t('insufficientRequestData'));
      setLanguageSyntax('plaintext');

      return;
    }

    const body = requestData.body;
    const replacedData = applyFormVariables(
      { url: requestData.url, headers: requestData.headers, body: body as string },
      applyVariables,
    );

    const generateCodeSnippet = async () => {
      try {
        const { language, variant } = getLanguageAndVariant(tabValue);
        switch (language) {
          case 'javascript':
            setLanguageSyntax('javascript');
            break;
          case LANGUAGES.PYTHON.toLowerCase():
            setLanguageSyntax('python');
            break;
          case LANGUAGES.JAVA.toLowerCase():
            setLanguageSyntax(LANGUAGES.JAVA.toLowerCase());
            break;
          case LANGUAGES.GO.toLowerCase():
            setLanguageSyntax(LANGUAGES.GO.toLowerCase());
            break;
          case 'csharp':
            setLanguageSyntax('csharp');
            break;
          case LANGUAGES.CURL.toLowerCase():
            setLanguageSyntax('cURL');
            break;
          case LANGUAGES.NODE_JS.toLowerCase():
            setLanguageSyntax('Native');
            break;
          default:
            setLanguageSyntax('plaintext');
            break;
        }

        const snippetOptions: GenerateSnippetOptions<LanguageKey> = {
          ...replacedData,
          language: language as LanguageKey,
          variant: variant as VariantKey<LanguageKey>,
        };

        const snippet = await generateSnippet(snippetOptions);
        setGeneratedCode(snippet);
      } catch (error: unknown) {
        showError(t('codeGenerationError'));
        setGeneratedCode(error instanceof Error ? error.message : t('codeGenerationError'));
        setLanguageSyntax('plaintext');
      }
    };

    void generateCodeSnippet();
  }, [tabValue, requestData, showError, applyFormVariables, applyVariables, t]);

  return { generatedCode, languageSyntax };
};
