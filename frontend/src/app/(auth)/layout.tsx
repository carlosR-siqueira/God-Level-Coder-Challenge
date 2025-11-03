import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Autenticação - Restaurant Analytics',
  description: 'Faça login para acessar o painel de análise de dados',
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
