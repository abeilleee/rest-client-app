import { render, screen } from '@testing-library/react';
import TransitionWrapper from '../components/Variables/TransitionWrapper';

describe('TransitionWrapper', () => {
  it('renders children inside the wrapper', () => {
    render(
      <TransitionWrapper in={true}>
        <div data-testid="child">Hello</div>
      </TransitionWrapper>,
    );

    expect(screen.getByTestId('child')).toHaveTextContent('Hello');
  });
});
