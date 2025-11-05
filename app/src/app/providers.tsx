'use client';

import { ContentProvider } from '@/components/content-provider';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export function Providers({ children }: Props) {
  return <ContentProvider>{children}</ContentProvider>;
}
