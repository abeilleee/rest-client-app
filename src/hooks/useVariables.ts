'use client';

import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useState, useMemo } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useNotifications } from '@/hooks/useNotifications';
import { useSupabaseUser } from '@/hooks/useSupabaseUser';
import type { Variable } from '@/types/types';

const STORAGE_KEY = 'rest-client-vars';
const VARIABLE_REGEX = /\{\{\s*([\p{L}\p{N}_-]+)\s*\}\}/gu;

type StorageShape = Record<string, Variable[]>;

export function useVariables() {
  const t = useTranslations('useVariables');
  const { showError } = useNotifications();
  const { userId } = useSupabaseUser();

  const [storage, setStorage] = useLocalStorage<StorageShape>(STORAGE_KEY, {}, (err) => {
    showError(t('localStorageError', { message: (err as Error).message }));
  });

  const currentUserId = userId ?? 'guest';

  const variables = useMemo(() => storage[currentUserId] ?? [], [storage, currentUserId]);

  const setVariablesForUser = useCallback(
    (vars: Variable[]) => {
      const newStorage: StorageShape = { ...storage };
      newStorage[currentUserId] = vars;
      setStorage(newStorage);
    },
    [currentUserId, storage, setStorage],
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, [variables]);

  const addVariable = useCallback(
    (key: string, value: string) => {
      if (!key.trim() || !value.trim()) {
        showError(t('emptyKeyOrValue'));
        return;
      }
      if (/\s/.test(key)) {
        showError(t('keyHasSpaces', { key }));
        return;
      }
      if (variables.some((v) => v.key === key)) {
        showError(t('keyAlreadyExists', { key }));
        return;
      }
      setVariablesForUser([...variables, { key, value }]);
    },
    [variables, setVariablesForUser, showError, t],
  );

  const updateVariable = useCallback(
    (key: string, value: string) => {
      setVariablesForUser(variables.map((v) => (v.key === key ? { ...v, value } : v)));
    },
    [variables, setVariablesForUser],
  );

  const removeVariable = useCallback(
    (key: string) => {
      setVariablesForUser(variables.filter((v) => v.key !== key));
    },
    [variables, setVariablesForUser],
  );

  const clearVariables = useCallback(() => {
    setVariablesForUser([]);
  }, [setVariablesForUser]);

  const applyVariables = useCallback(
    (input: string): string | null => {
      if (!input) return input;

      try {
        return input.replace(VARIABLE_REGEX, (_, key: string) => {
          if (/\s/.test(key)) {
            throw new Error(t('keyHasSpaces', { key }));
          }
          const found = variables.find((v) => v.key === key);
          if (!found) {
            throw new Error(t('keyNotDefined', { key }));
          }
          return found.value;
        });
      } catch (error) {
        showError((error as Error).message);
        return null;
      }
    },
    [variables, showError, t],
  );

  type RestForm = {
    url: string;
    headers?: Record<string, string>;
    body?: string;
  };

  const applyFormVariables = useCallback((form: RestForm, apply: (s: string) => string | null): RestForm => {
    const applyString = (val: string) => {
      if (typeof val !== 'string') return val;
      return apply(val) ?? val;
    };

    const url = applyString(form.url);

    let headers: Record<string, string> | undefined = undefined;
    if (form.headers) {
      headers = {};
      for (const [k, v] of Object.entries(form.headers)) {
        const appliedKey = applyString(k);
        const appliedValue = applyString(v);
        if (typeof appliedKey === 'string' && typeof appliedValue === 'string') {
          headers[appliedKey] = appliedValue;
        }
      }
    }

    let body: string | undefined = form.body;
    if (form.body && typeof form.body === 'string') {
      const appliedBody = apply(form.body);
      if (appliedBody !== null) {
        body = appliedBody;
      }
    }

    return { url, headers, body };
  }, []);

  return {
    variables,
    loading,
    addVariable,
    updateVariable,
    removeVariable,
    clearVariables,
    applyVariables,
    applyFormVariables,
  };
}
