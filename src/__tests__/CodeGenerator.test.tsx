import { render, screen, fireEvent } from '@testing-library/react';
import CodeGenerator from '../components/Client/CodeGenerator';
import type { RestRequest } from '../types';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

const mockGetGeneratedCode = jest.fn();

jest.mock('../hooks', () => ({
  useCodeGenerator: () => ({
    generatedCode: 'MOCK_CODE',
    languageSyntax: 'json',
    getGeneratedCode: mockGetGeneratedCode,
  }),
}));

jest.mock('../components/Client/constants', () => ({
  LANGUAGES: {
    JSON: 'JSON',
    JS: 'JavaScript',
  },
}));

jest.mock('react-syntax-highlighter', () => ({
  __esModule: true,
  default: ({ children }: { children: string }) => <div>{children}</div>,
}));

jest.mock('react-syntax-highlighter/dist/esm/styles/hljs', () => ({
  __esModule: true,
  docco: {},
  a11yDark: {},
}));

describe('CodeGenerator', () => {
  const mockRequestData: RestRequest = {
    url: '/api/test',
    method: 'GET',
    headers: {},
    body: undefined,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders accordion and generated code', () => {
    render(<CodeGenerator requestData={mockRequestData} />);

    const summary = screen.getByText('generatedCode');
    expect(summary).toBeInTheDocument();

    fireEvent.click(summary);

    expect(screen.getByText('MOCK_CODE')).toBeInTheDocument();
    expect(screen.getByText('JSON')).toBeInTheDocument();
    expect(screen.getByText('JavaScript')).toBeInTheDocument();
  });

  it('calls getGeneratedCode on generate button click', () => {
    render(<CodeGenerator requestData={mockRequestData} />);

    const generateButton = screen.getByRole('button', { name: /generateCode/i });
    fireEvent.click(generateButton);

    expect(mockGetGeneratedCode).toHaveBeenCalled();
  });
});
