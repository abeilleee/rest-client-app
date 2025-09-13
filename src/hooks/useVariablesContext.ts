'use client';

import { useContext } from 'react';
import { VariablesContext } from '@/context/VariablesContext';

export function useVariablesContext() {
  const ctx = useContext(VariablesContext);
  if (!ctx) throw new Error('useVariables must be used inside VariablesProvider');
  return ctx;
}
