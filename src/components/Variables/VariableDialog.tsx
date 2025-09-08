'use client';

import { Visibility, VisibilityOff } from '@mui/icons-material';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  IconButton,
  InputAdornment,
  Box,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState, useEffect } from 'react';
import TransitionWrapper from './TransitionWrapper';
import type { Variable } from './mockVariables';

interface VariableDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (variable: Variable) => void;
  variableToEdit?: Variable;
}

const VariableDialog = ({ open, onClose, onSave, variableToEdit }: VariableDialogProps) => {
  const [name, setName] = useState(variableToEdit?.name || '');
  const [value, setValue] = useState(variableToEdit?.value || '');
  const [scope, setScope] = useState<Variable['scope']>(variableToEdit?.scope || 'Global');
  const [showValue, setShowValue] = useState(false);

  const t = useTranslations('VariablesPage');

  useEffect(() => {
    if (open) {
      setName(variableToEdit?.name || '');
      setValue(variableToEdit?.value || '');
      setScope(variableToEdit?.scope || 'Global');
      setShowValue(false);
    }
  }, [open, variableToEdit]);

  const handleSave = () => {
    onSave({
      id: variableToEdit?.id || Date.now(),
      name,
      value,
      scope,
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} slots={{ transition: TransitionWrapper }} fullWidth maxWidth="sm">
      <DialogTitle>{variableToEdit ? t('editButton') : t('addButton')}</DialogTitle>
      <DialogContent>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label={t('name')}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            fullWidth
            margin="normal"
          />

          <TextField
            label={t('value')}
            type={showValue ? 'text' : 'password'}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
            }}
            fullWidth
            margin="normal"
            variant="outlined"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => {
                        setShowValue((prev) => {
                          return !prev;
                        });
                      }}
                      edge="end"
                    >
                      {showValue ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>{t('scope')}</InputLabel>
            <Select
              value={scope}
              onChange={(e) => {
                setScope(e.target.value);
              }}
              label="Scope"
            >
              <MenuItem value="Global">{t('global')}</MenuItem>
              <MenuItem value="Environment">{t('environment')}</MenuItem>
            </Select>
          </FormControl>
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
