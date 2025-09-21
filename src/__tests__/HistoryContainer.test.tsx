import { render, screen } from '@testing-library/react';
import HistoryContainer from '../components/History/HistoryContainer';

describe('HistoryContainer', () => {
  it('renders children inside the container', () => {
    render(
      <HistoryContainer>
        <div data-testid="child">Hello rabbit</div>
      </HistoryContainer>,
    );

    const child = screen.getByTestId('child');
    expect(child).toBeInTheDocument();
    expect(child).toHaveTextContent('Hello rabbit');
  });
});
