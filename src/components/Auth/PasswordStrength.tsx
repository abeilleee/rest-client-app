'use client';

import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Stack, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { useTranslations } from 'next-intl';

type PasswordStrengthProps = {
  password: string;
};

type PasswordRuleId = 'minLength' | 'hasLetter' | 'hasDigit' | 'hasSpecial';

type PasswordRule = {
  id: PasswordRuleId;
  test: (password: string) => boolean;
};

const passwordRules: PasswordRule[] = [
  { id: 'minLength', test: (password: string) => password.length >= 8 },
  { id: 'hasLetter', test: (password: string) => /\p{L}/u.test(password) },
  { id: 'hasDigit', test: (password: string) => /\p{N}/u.test(password) },
  { id: 'hasSpecial', test: (password: string) => /[^\p{L}\p{N}]/u.test(password) },
];

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const t = useTranslations('Auth.PasswordStrength');

  return (
    <Stack>
      <List dense disablePadding sx={{ px: 1 }}>
        {passwordRules.map((rule) => {
          const isValid = rule.test(password);
          return (
            <ListItem key={rule.id} sx={{ p: 0 }}>
              <ListItemIcon sx={{ minWidth: 28 }}>
                {isValid ? (
                  <CheckCircleIcon color="success" fontSize="small" />
                ) : (
                  <CancelIcon color="disabled" fontSize="small" />
                )}
              </ListItemIcon>
              <ListItemText
                primary={t(`rules.${rule.id}`)}
                slotProps={{
                  primary: {
                    variant: 'caption',
                    color: isValid ? 'success.main' : 'text.secondary',
                  },
                }}
              />
            </ListItem>
          );
        })}
      </List>
    </Stack>
  );
}
