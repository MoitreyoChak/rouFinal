import type { ReactNode } from 'react';
import AppHeader from '@/components/shared/AppHeader';

export default function CandidateLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader role="candidate" />
      <main className="flex-1">{children}</main>
    </div>
  );
}
