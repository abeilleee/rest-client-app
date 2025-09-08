export interface Variable {
  id: number;
  name: string;
  value: string;
  scope: 'Global' | 'Environment';
}

// export const mockVariables: Variable[] = [];

export const mockVariables: Variable[] = [
  { id: 1, name: 'API_URL', value: 'https://api.example.com', scope: 'Global' },
  { id: 2, name: 'TOKEN', value: '•••••••', scope: 'Environment' },
];
