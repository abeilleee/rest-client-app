import { render } from '@testing-library/react';
import { VariablesContext } from '../../src/context/VariablesContext';
import ClientPage from '../app/[locale]/(private)/client/[[...params]]/page';
import type { Variable } from '@/types/types';

type RestForm = {
  url: string;
  headers?: Record<string, string>;
  body?: string;
};

describe('ClientPage', () => {
  it('renders without crashing', () => {
    const mockVariables: {
      variables: Variable[];
      loading: boolean;
      addVariable: (key: string, value: string) => void;
      updateVariable: (key: string, value: string) => void;
      removeVariable: (key: string) => void;
      clearVariables: () => void;
      applyVariables: (input: string) => string | null;
      applyFormVariables: (form: RestForm, apply: (s: string) => string | null) => RestForm;
    } = {
      variables: [],
      loading: false,
      addVariable: () => {},
      updateVariable: () => {},
      removeVariable: () => {},
      clearVariables: () => {},
      applyVariables: (input) => input,
      applyFormVariables: (form) => ({ ...form }),
    };

    render(
      <VariablesContext.Provider value={mockVariables}>
        <ClientPage />
      </VariablesContext.Provider>,
    );
  });
});
