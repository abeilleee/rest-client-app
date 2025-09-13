'use client';

import { createContext } from 'react';
import type { useVariables } from '@/hooks/useVariables';

type VariablesContextType = ReturnType<typeof useVariables>;

export const VariablesContext = createContext<VariablesContextType | undefined>(undefined);
