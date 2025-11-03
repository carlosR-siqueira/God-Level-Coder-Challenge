"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardSalesRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Redireciona para a rota principal criada em /sales
    router.replace('/sales');
  }, [router]);

  return <div>Redirecionando para Vendas...</div>;
}
