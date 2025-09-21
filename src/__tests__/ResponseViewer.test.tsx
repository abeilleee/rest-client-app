import { render, screen } from '@testing-library/react';
import ResponseViewer from '../components/Client/ResponseViewer';
import type { RestResponse } from '../types/types';

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

const mockSuccessData: RestResponse = {
  status: 200,
  statusText: 'OK',
  duration: 123,
  data: { message: 'Hello World' },
};

const mockErrorData: RestResponse = {
  status: 400,
  statusText: 'Bad Request',
  duration: 50,
  data: {},
};

describe('ResponseViewer', () => {
  it('renders header and status chip correctly for success status', () => {
    render(<ResponseViewer data={mockSuccessData} status={mockSuccessData.status} msg="" loading={false} />);
    expect(screen.getByText(/response/i)).toBeInTheDocument();
    expect(screen.getByText('200')).toBeInTheDocument();
  });

  it('renders error chip for failed status', () => {
    render(<ResponseViewer data={mockErrorData} status={mockErrorData.status} msg="" loading={false} />);
    expect(screen.getByText('400')).toBeInTheDocument();
  });
});
