import type { ReactNode } from 'react';
import AppHeader from '@/components/shared/AppHeader';

export default function RecruiterLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <AppHeader role="recruiter" />
      <main className="flex-1">{children}</main>
    </div>
  );
}
