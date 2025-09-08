'use client';

import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { TextField, InputAdornment, IconButton, Stack } from '@mui/material';
import { useState } from 'react';
import PasswordStrength from './PasswordStrength';
import type { UseFormRegisterReturn } from 'react-hook-form';

type PasswordFieldProps = {
  label: string;
  error?: boolean;
  helperText?: string;
  register: UseFormRegisterReturn;
  showStrength?: boolean;
  password?: string;
};

export default function PasswordField({
  label,
  error,
  helperText,
  register,
  showStrength = false,
  password = '',
}: PasswordFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Stack gap={1}>
      <TextField
        fullWidth
        label={label}
        {...register}
        error={!!error}
        helperText={error && helperText}
        type={showPassword ? 'text' : 'password'}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => {
                    setShowPassword((prev) => !prev);
                  }}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      {showStrength && <PasswordStrength password={password} />}
    </Stack>
  );
}
