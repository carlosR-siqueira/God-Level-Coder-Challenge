'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/react-query';
import { useAuthStore } from '@/lib/auth';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  const { isAuthenticated, login } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Só executa no lado do cliente
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      
      if (token) {
        login(token);
        // Se estiver na página de login e já autenticado, redireciona para o dashboard
        if (pathname === '/login') {
          router.push('/dashboard');
        }
      } else if (!pathname.includes('login')) {
        // Se não estiver autenticado e não estiver na página de login, redireciona para o login
        router.push('/login');
      }
      
      setIsInitialized(true);
    }
  }, [login, router, pathname]);

  // Se ainda não inicializou, mostra um loader
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  // Se estiver na página de login e já estiver autenticado, não renderiza nada até o redirecionamento
  if (isAuthenticated && pathname === '/login') {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
