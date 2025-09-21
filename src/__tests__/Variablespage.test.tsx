import { render, screen } from '@testing-library/react';
import VariablesPage from '@/app/[locale]/(private)/variables/page';

jest.mock('../components/Variables/VariablesContainer', () => {
  const Mock = () => <div data-testid="variables-container">Variables Container Mock</div>;
  Mock.displayName = 'VariablesContainerMock';
  return Mock;
});

describe('VariablesPage', () => {
  it('renders the VariablesContainer', async () => {
    render(<VariablesPage />);

    const container = await screen.findByTestId('variables-container');
    expect(container).toBeInTheDocument();
    expect(container).toHaveTextContent('Variables Container Mock');
  });
});
