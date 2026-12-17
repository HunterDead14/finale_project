'use client';

import type { ReactNode } from 'react';
import { SiteLayout } from '../../src/layouts/SiteLayout';

export default function SiteGroupLayout({ children }: { children: ReactNode }) {
  return <SiteLayout>{children}</SiteLayout>;
}
