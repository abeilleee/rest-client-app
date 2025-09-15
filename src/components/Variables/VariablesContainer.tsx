'use client';

import { Container, Paper, Box, CircularProgress } from '@mui/material';
import { useState, useEffect } from 'react';
import { useVariablesContext } from '@/hooks/useVariablesContext';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import VariableDialog from './VariableDialog';
import VariablesEmptyState from './VariablesEmptyState';
import VariablesHeader from './VariablesHeader';
import VariablesTable from './VariablesTable';
import type { Variable } from '@/types/types';

const VariablesContainer = () => {
  const { variables, addVariable, updateVariable, removeVariable, loading } = useVariablesContext();
  const [openDialog, setOpenDialog] = useState(false);
  const [variableToEdit, setVariableToEdit] = useState<Variable | undefined>(undefined);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [variableToDelete, setVariableToDelete] = useState<Variable | undefined>(undefined);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAdd = () => {
    setVariableToEdit(undefined);
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
  };

  const handleSave = (variable: Variable) => {
    if (variableToEdit) {
      updateVariable(variableToEdit.key, variable.value);
    } else {
      addVariable(variable.key, variable.value);
    }

    setOpenDialog(false);
  };

  const handleEdit = (variable: Variable) => {
    setVariableToEdit(variable);
    setOpenDialog(true);
  };

  const handleDelete = (variable: Variable) => {
    setVariableToDelete(variable);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (variableToDelete) removeVariable(variableToDelete.key);
    setDeleteDialogOpen(false);
    setVariableToDelete(undefined);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setVariableToDelete(undefined);
  };

  if (!mounted || loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh" width="100%">
        <CircularProgress size={60} thickness={5} color="primary" />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ p: 4, flex: 1 }}>
      <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <VariablesHeader onAdd={handleAdd} />
        <Box display="flex" flexDirection="column" gap={2}>
          {variables.length > 0 ? (
            <VariablesTable variables={variables} onEdit={handleEdit} onDelete={handleDelete} />
          ) : (
            <VariablesEmptyState onAdd={handleAdd} />
          )}
        </Box>
      </Paper>

      <VariableDialog open={openDialog} onClose={handleClose} onSave={handleSave} variableToEdit={variableToEdit} />

      <DeleteConfirmDialog open={deleteDialogOpen} onClose={handleCloseDeleteDialog} onConfirm={handleConfirmDelete} />
    </Container>
  );
};

export default VariablesContainer;
