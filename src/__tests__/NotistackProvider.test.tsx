import { render, screen } from '@testing-library/react';
import NotistackProvider from '@/providers/NotistackProvider';

describe('NotistackProvider', () => {
  it('renders children without crashing', () => {
    render(
      <NotistackProvider>
        <div data-testid="child">Hello</div>
      </NotistackProvider>,
    );

    expect(screen.getByTestId('child')).toHaveTextContent('Hello');
  });
});
