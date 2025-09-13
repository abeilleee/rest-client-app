'use client';

import { VariablesContext } from '@/context/VariablesContext';
import { useVariables } from '@/hooks/useVariables';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export function VariablesProvider({ children }: Props) {
  const value = useVariables();

  return <VariablesContext.Provider value={value}>{children}</VariablesContext.Provider>;
}
