'use client';

import { Visibility, VisibilityOff } from '@mui/icons-material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Typography,
  TextField,
  Box,
  TableSortLabel,
  Tooltip,
  Snackbar,
  Alert,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import TransitionWrapper from './TransitionWrapper';
import type { Variable } from './mockVariables';

interface VariablesTableProps {
  variables: Variable[];
  onEdit?: (variable: Variable) => void;
  onDelete?: (variable: Variable) => void;
  onCopy?: (variable: Variable) => void;
}

const VariableValueCell = ({ value }: { value: string }) => {
  const [showValue, setShowValue] = useState(false);

  return (
    <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap">
      <Typography>{showValue ? value : '•••••••'}</Typography>
      <Box display="flex" gap={0.5}>
        <IconButton
          onClick={() => {
            setShowValue((prev) => {
              return !prev;
            });
          }}
          size="small"
          sx={{ ml: 1 }}
        >
          {showValue ? <VisibilityOff /> : <Visibility />}
        </IconButton>
      </Box>
    </Box>
  );
};

const VariablesTable = ({ variables, onEdit, onDelete, onCopy }: VariablesTableProps) => {
  const t = useTranslations('VariablesPage');
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<'name' | 'scope'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const filteredVariables = variables
    .filter((v) => v.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const fieldA = a[sortField].toLowerCase();
      const fieldB = b[sortField].toLowerCase();
      if (fieldA < fieldB) return sortDirection === 'asc' ? -1 : 1;
      if (fieldA > fieldB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

  const handleSort = (field: 'name' | 'scope') => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleCopy = (variable: Variable) => {
    void navigator.clipboard.writeText(variable.value);
    setSnackbarOpen(true);
    if (onCopy) onCopy(variable);
  };

  return (
    <>
      <TextField
        placeholder={t('searchPlaceholder')}
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        fullWidth
        margin="normal"
      />

      <Box sx={{ width: '100%', overflowX: 'auto' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'name'}
                    direction={sortField === 'name' ? sortDirection : 'asc'}
                    onClick={() => {
                      handleSort('name');
                    }}
                  >
                    {t('name')}
                  </TableSortLabel>
                </TableCell>
                <TableCell>{t('value')}</TableCell>
                <TableCell>
                  <TableSortLabel
                    active={sortField === 'scope'}
                    direction={sortField === 'scope' ? sortDirection : 'asc'}
                    onClick={() => {
                      handleSort('scope');
                    }}
                  >
                    {t('scope')}
                  </TableSortLabel>
                </TableCell>
                <TableCell>{t('actions')}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredVariables.map((v) => (
                <TableRow key={v.id}>
                  <TableCell>
                    <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap">
                      <Typography>{v.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <VariableValueCell value={v.value} />
                  </TableCell>
                  <TableCell>
                    <Box display="flex" justifyContent="flex-start" flexWrap="wrap">
                      <Chip label={v.scope === 'Global' ? t('global') : t('environment')} />
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" gap={1} flexWrap="wrap">
                      <Tooltip title={t('edit')}>
                        <IconButton
                          onClick={() => {
                            if (onEdit) onEdit(v);
                          }}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={t('delete')}>
                        <IconButton
                          onClick={() => {
                            if (onDelete) onDelete(v);
                          }}
                        >
                          <DeleteIcon color="error" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={t('copy')}>
                        <IconButton
                          onClick={() => {
                            handleCopy(v);
                          }}
                        >
                          <ContentCopyIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => {
          setSnackbarOpen(false);
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        slots={{ transition: TransitionWrapper }}
      >
        <Alert severity="success" sx={{ width: '100%' }}>
          {t('copied')}
        </Alert>
      </Snackbar>
    </>
  );
};

export default VariablesTable;
