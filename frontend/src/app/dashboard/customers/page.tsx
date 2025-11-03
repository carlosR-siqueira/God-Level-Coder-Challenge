"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardCustomersRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/customers');
  }, [router]);

  return <div>Redirecionando para Clientes...</div>;
}
