import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  user: {
    username: string | null;
    role: string | null;
  };
  login: (token: string, userData?: { username: string; role: string }) => void;
  logout: () => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      isAuthenticated: false,
      user: {
        username: null,
        role: null,
      },
      login: (token: string, userData?: { username: string; role: string }) => {
        set({ 
          token, 
          isAuthenticated: true,
          user: {
            username: userData?.username || null,
            role: userData?.role || 'user',
          }
        });
      },
      logout: () => {
        set({ 
          token: null, 
          isAuthenticated: false,
          user: {
            username: null,
            role: null,
          }
        });
      },
      initialize: () => {
        // Inicialização do estado
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('auth_token');
          if (token) {
            // Aqui você pode decodificar o JWT para obter informações do usuário
            // Por enquanto, apenas definimos o token
            set({ 
              token, 
              isAuthenticated: true,
              user: {
                username: 'admin', // Isso deve vir do token decodificado
                role: 'admin',    // Isso deve vir do token decodificado
              }
            });
          }
        }
      },
    }),
    {
      name: 'auth-storage', // Nome da chave no localStorage
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
      }),
    }
  )
);

// Inicializa o estado de autenticação quando o store é carregado
if (typeof window !== 'undefined') {
  useAuthStore.getState().initialize();
}
