"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardReportsRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/reports');
  }, [router]);

  return <div>Redirecionando para Relatórios...</div>;
}
