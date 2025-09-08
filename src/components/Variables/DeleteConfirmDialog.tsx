'use client';

import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material';
import { useTranslations } from 'next-intl';
import TransitionWrapper from './TransitionWrapper';

interface DeleteConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteConfirmDialog = ({ open, onClose, onConfirm }: DeleteConfirmDialogProps) => {
  const t = useTranslations('VariablesPage');

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" slots={{ transition: TransitionWrapper }}>
      <DialogTitle>{t('deleteDialogTitle')}</DialogTitle>
      <DialogContent>
        <DialogContentText>{t('deleteDialogText')}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('cancelButton')}</Button>
        <Button onClick={onConfirm} variant="contained" color="error">
          {t('deleteButton')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmDialog;
