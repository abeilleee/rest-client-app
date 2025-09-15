'use client';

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
  Typography,
  TextField,
  Box,
  TableSortLabel,
  Tooltip,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import type { Variable } from '@/types/types';

interface VariablesTableProps {
  variables: Variable[];
  onEdit?: (variable: Variable) => void;
  onDelete?: (variable: Variable) => void;
}

const VariableValueCell = ({ value }: { value: string }) => {
  return <Typography>{value}</Typography>;
};

const VariablesTable = ({ variables, onEdit, onDelete }: VariablesTableProps) => {
  const t = useTranslations('VariablesPage');
  const [search, setSearch] = useState('');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const filteredVariables = variables
    .filter((v) => v.key.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const fieldA = a.key.toLowerCase();
      const fieldB = b.key.toLowerCase();
      if (fieldA < fieldB) return sortDirection === 'asc' ? -1 : 1;
      if (fieldA > fieldB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

  const handleSort = () => {
    setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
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

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '40%' }}>
                <TableSortLabel active direction={sortDirection} onClick={handleSort}>
                  {t('key')}
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ width: '40%' }}>{t('value')}</TableCell>
              <TableCell sx={{ width: '20%' }}>{t('actions')}</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredVariables.map((v) => (
              <TableRow key={v.key}>
                <TableCell sx={{ width: '40%' }}>
                  <Typography>{v.key}</Typography>
                </TableCell>
                <TableCell sx={{ width: '40%' }}>
                  <VariableValueCell value={v.value} />
                </TableCell>
                <TableCell sx={{ width: '20%' }}>
                  <Box display="flex" gap={1}>
                    {onEdit && (
                      <Tooltip title={t('edit')}>
                        <IconButton
                          onClick={() => {
                            onEdit(v);
                          }}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    {onDelete && (
                      <Tooltip title={t('delete')}>
                        <IconButton
                          onClick={() => {
                            onDelete(v);
                          }}
                        >
                          <DeleteIcon color="error" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default VariablesTable;
