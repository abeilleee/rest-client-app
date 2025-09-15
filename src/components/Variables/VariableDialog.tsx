'use client';

import LockIcon from '@mui/icons-material/Lock';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  InputAdornment,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';
import TransitionWrapper from './TransitionWrapper';
import type { Variable } from '@/types/types';

interface VariableDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (variable: Variable) => void;
  variableToEdit?: Variable;
}

const VariableDialog = ({ open, onClose, onSave, variableToEdit }: VariableDialogProps) => {
  const [key, setKey] = useState(variableToEdit?.key || '');
  const [value, setValue] = useState(variableToEdit?.value || '');

  const t = useTranslations('VariablesPage');

  useEffect(() => {
    if (open) {
      setKey(variableToEdit?.key || '');
      setValue(variableToEdit?.value || '');
    }
  }, [open, variableToEdit]);

  const handleSave = () => {
    if (!key.trim() || !value.trim()) return;
    onSave({ key, value });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} slots={{ transition: TransitionWrapper }} fullWidth maxWidth="sm">
      <DialogTitle>{variableToEdit ? t('editButton') : t('addButton')}</DialogTitle>
      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label={t('key')}
            value={key}
            onChange={(e) => {
              setKey(e.target.value);
            }}
            fullWidth
            margin="normal"
            slotProps={{
              input: {
                readOnly: !!variableToEdit,
                style: {
                  backgroundColor: variableToEdit ? '#f5f5f5' : 'white',
                  cursor: variableToEdit ? 'not-allowed' : 'text',
                  paddingRight: variableToEdit ? 32 : undefined,
                },
                endAdornment: variableToEdit ? (
                  <InputAdornment position="end">
                    <LockIcon fontSize="small" color="disabled" />
                  </InputAdornment>
                ) : undefined,
              },
            }}
            helperText={variableToEdit ? t('keyReadOnly') : ''}
          />

          <TextField
            label={t('value')}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
            }}
            fullWidth
            margin="normal"
          />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button
          onClick={() => {
            onClose();
          }}
        >
          {t('cancelButton')}
        </Button>
        <Button
          onClick={() => {
            handleSave();
          }}
          variant="contained"
        >
          {t('saveButton')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default VariableDialog;
