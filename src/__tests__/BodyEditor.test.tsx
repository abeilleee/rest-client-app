import { render, screen, fireEvent } from '@testing-library/react';
import BodyEditor from '../components/Client/BodyEditor';
import type { ChangeEvent } from 'react';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

jest.mock('@monaco-editor/react', () => ({
  __esModule: true,
  default: ({
    value,
    onChange,
    onMount,
  }: {
    value: string;
    onChange?: (val: string | undefined) => void;
    onMount?: (editor: unknown) => void;
  }) => {
    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
      if (onChange) onChange(e.target.value);
    };

    const handleMount = () => {
      if (onMount) onMount({ run: jest.fn() });
    };

    return <textarea data-testid="monaco-mock" value={value} onChange={handleChange} onFocus={handleMount} />;
  },
}));

jest.mock('../components/RocketLoader', () => {
  const RocketLoaderMock = () => <div>Loading...</div>;
  return RocketLoaderMock;
});

describe('BodyEditor', () => {
  it('renders editor and initial tab', () => {
    render(<BodyEditor value="test" onChange={jest.fn()} setCurrentBody={jest.fn()} />);
    expect(screen.getByText('bodyEditorTitle')).toBeInTheDocument();
    expect(screen.getByTestId('monaco-mock')).toHaveValue('test');
  });

  it('calls onChange when typing in TextField tab', () => {
    const handleChange = jest.fn();
    const setCurrentBody = jest.fn();

    render(<BodyEditor value="" onChange={handleChange} setCurrentBody={setCurrentBody} />);

    const tabs = screen.getAllByRole('tab');
    fireEvent.click(tabs[1]);

    const textarea = screen.getByPlaceholderText('bodyPlaceholder');
    fireEvent.change(textarea, { target: { value: 'hello' } });

    expect(handleChange).toHaveBeenCalledWith('hello');
    expect(setCurrentBody).toHaveBeenCalledWith(JSON.stringify('hello'));
  });

  it('calls editor onChange when typing in MonacoEditor', () => {
    const handleChange = jest.fn();
    const setCurrentBody = jest.fn();

    render(<BodyEditor value="{}" onChange={handleChange} setCurrentBody={setCurrentBody} />);
    const editor = screen.getByTestId('monaco-mock');
    fireEvent.change(editor, { target: { value: '{"a":1}' } });

    expect(handleChange).toHaveBeenCalledWith('{"a":1}');
    expect(setCurrentBody).toHaveBeenCalledWith('{"a":1}');
  });

  it('switches tabs', () => {
    render(<BodyEditor value="" onChange={jest.fn()} setCurrentBody={jest.fn()} />);
    const tabs = screen.getAllByRole('tab');
    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
  });
});
