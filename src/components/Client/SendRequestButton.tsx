import { Send } from '@mui/icons-material';
import { Button, CircularProgress } from '@mui/material';
import { useTranslations } from 'next-intl';

type SendRequestButtonProps = {
  isLoading: boolean;
  disabled: boolean;
  onClick: () => void;
};

export default function SendRequestButton({ isLoading, disabled, onClick }: SendRequestButtonProps) {
  const t = useTranslations('ClientPage');

  return (
    <Button
      variant="contained"
      disabled={disabled || isLoading}
      onClick={onClick}
      startIcon={isLoading ? <CircularProgress size={16} /> : <Send />}
      sx={{ minWidth: 125, mt: 1 }}
    >
      {isLoading ? `${t('sending')}` : `${t('send')}`}
    </Button>
  );
}
