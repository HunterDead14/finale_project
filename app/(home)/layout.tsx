'use client';

import type { ReactNode } from 'react';
import { HomeLayout } from '../../src/layouts/HomeLayout';

export default function HomeGroupLayout({ children }: { children: ReactNode }) {
  return <HomeLayout>{children}</HomeLayout>;
}
