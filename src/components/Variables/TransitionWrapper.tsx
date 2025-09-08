'use client';
import { Slide } from '@mui/material';
import { forwardRef } from 'react';
import type { TransitionProps } from '@mui/material/transitions';

const TransitionWrapper = forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default TransitionWrapper;
