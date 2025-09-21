import { render, screen } from '@testing-library/react';
import AuthContainer from '../components/Auth/AuthContainer';

describe('AuthContainer', () => {
  it('renders children inside Paper', () => {
    render(
      <AuthContainer>
        <div data-testid="child">Hello World</div>
      </AuthContainer>,
    );

    const child = screen.getByTestId('child');
    expect(child).toBeInTheDocument();
    expect(child).toHaveTextContent('Hello World');
  });

  it('renders Container with role main', () => {
    render(
      <AuthContainer>
        <span>Test</span>
      </AuthContainer>,
    );

    const container = screen.getByRole('main');
    expect(container).toBeInTheDocument();
  });

  it('renders Paper element inside Container', () => {
    render(
      <AuthContainer>
        <span>Test</span>
      </AuthContainer>,
    );

    const container = screen.getByRole('main');
    const paper = container.querySelector('.MuiPaper-root');
    expect(paper).toBeInTheDocument();
  });
});
