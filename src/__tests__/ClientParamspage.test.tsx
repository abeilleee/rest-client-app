import { render, screen } from '@testing-library/react';
import Client from '@/app/[locale]/(private)/client/[[...params]]/page';

jest.mock('../components/Client/ClientPage', () => {
  const Mock = () => <div data-testid="client-page">Client Page Mock</div>;
  Mock.displayName = 'ClientPageMock';
  return Mock;
});

describe('Client page', () => {
  it('renders the Client page', async () => {
    render(<Client />);

    const clientElement = await screen.findByTestId('client-page');

    expect(clientElement).toBeInTheDocument();
    expect(clientElement).toHaveTextContent('Client Page Mock');
  });
});
