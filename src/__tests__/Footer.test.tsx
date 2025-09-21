import { render, screen } from '@testing-library/react';
import Footer from '../components/Footer/Footer';

jest.mock('next-intl', () => ({
  useTranslations: () => {
    return Object.assign((key: string) => key, {
      raw: (key: string) =>
        key === 'authorsList'
          ? [
              { name: 'Alice', github: 'https://github.com/alice' },
              { name: 'Bob', github: 'https://github.com/bob' },
            ]
          : [],
    });
  },
}));

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: { alt?: string }) => <span>{props.alt}</span>,
}));

describe('Footer', () => {
  it('renders authors with GitHub links', () => {
    render(<Footer />);

    expect(screen.getByText('authors:')).toBeInTheDocument();

    const aliceLink = screen.getByText((content, element) => element?.tagName === 'A' && content.includes('Alice'));
    expect(aliceLink).toHaveAttribute('href', 'https://github.com/alice');

    const bobLink = screen.getByText((content, element) => element?.tagName === 'A' && content.includes('Bob'));
    expect(bobLink).toHaveAttribute('href', 'https://github.com/bob');
  });

  it('renders the created year', () => {
    render(<Footer createdYear={2023} />);
    expect(screen.getByText('© 2023')).toBeInTheDocument();
  });

  it('renders the course link with logo', () => {
    render(<Footer courseHref="https://example.com" logoSrc="/logo.png" logoAlt="Logo" />);

    const courseLink = screen.getByLabelText('Course page');
    expect(courseLink).toHaveAttribute('href', 'https://example.com');

    const logo = screen.getByText('Logo');
    expect(logo).toBeInTheDocument();
  });
});
