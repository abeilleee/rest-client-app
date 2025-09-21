import { render, screen } from '@testing-library/react';
import { useContext } from 'react';
import { VariablesContext } from '@/context/VariablesContext';
import { VariablesProvider } from '@/providers/VariablesProvider';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

jest.mock('../hooks/useVariables', () => ({
  useVariables: () => ({
    variables: [],
    addVariable: jest.fn(),
    updateVariable: jest.fn(),
    removeVariable: jest.fn(),
    clearVariables: jest.fn(),
    substituteString: jest.fn(),
  }),
}));

describe('VariablesProvider', () => {
  it('provides variables context to children', () => {
    const Child = () => {
      const context = useContext(VariablesContext);
      return <div data-testid="child">{context ? 'has context' : 'no context'}</div>;
    };

    render(
      <VariablesProvider>
        <Child />
      </VariablesProvider>,
    );

    expect(screen.getByTestId('child')).toHaveTextContent('has context');
  });
});
