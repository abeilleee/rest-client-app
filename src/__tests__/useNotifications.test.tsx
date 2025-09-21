import { renderHook } from '@testing-library/react';
import { SnackbarProvider } from 'notistack';
import { useNotifications } from '../hooks/useNotifications';

describe('useNotifications', () => {
  it('should call enqueueSnackbar without throwing', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => <SnackbarProvider>{children}</SnackbarProvider>;
    const { result } = renderHook(() => useNotifications(), { wrapper });

    expect(() => {
      result.current.showSuccess('success message');
    }).not.toThrow();
    expect(() => {
      result.current.showError('error message');
    }).not.toThrow();
    expect(() => {
      result.current.showWarning('warning message');
    }).not.toThrow();
    expect(() => {
      result.current.showInfo('info message');
    }).not.toThrow();
    expect(() => {
      result.current.closeSnackbar('id');
    }).not.toThrow();
  });
});
