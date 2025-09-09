'use client';

import { Container, Paper, Box } from '@mui/material';
import { useState } from 'react';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import { mockVariables } from './mockVariables';
import VariableDialog from './VariableDialog';
import VariablesEmptyState from './VariablesEmptyState';
import VariablesHeader from './VariablesHeader';
import VariablesTable from './VariablesTable';
import type { Variable } from './mockVariables';

const VariablesContainer = () => {
  const [variables, setVariables] = useState<Variable[]>(mockVariables);
  const [openDialog, setOpenDialog] = useState(false);
  const [variableToEdit, setVariableToEdit] = useState<Variable | undefined>(undefined);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [variableToDelete, setVariableToDelete] = useState<Variable | undefined>(undefined);

  const handleAdd = () => {
    setVariableToEdit(undefined);
    setOpenDialog(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
  };

  const handleSave = (variable: Variable) => {
    setVariables((prev) => {
      const exists = prev.find((v) => v.id === variable.id);
      if (exists) {
        return prev.map((v) => (v.id === variable.id ? variable : v));
      }
      return [...prev, variable];
    });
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
    if (variableToDelete) {
      setVariables((prev) => prev.filter((v) => v.id !== variableToDelete.id));
    }
    setDeleteDialogOpen(false);
    setVariableToDelete(undefined);
  };

  const handleCloseDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setVariableToDelete(undefined);
  };

  const handleCopy = (variable: Variable) => {
    void navigator.clipboard.writeText(variable.value);
  };

  return (
    <Container maxWidth="lg" sx={{ p: 4, flex: 1 }}>
      <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2, maxwidth: '200px' }}>
        <VariablesHeader onAdd={handleAdd} />
        <Box display="flex" flexDirection="column" gap={2}>
          {variables.length > 0 ? (
            <VariablesTable variables={variables} onEdit={handleEdit} onDelete={handleDelete} onCopy={handleCopy} />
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
