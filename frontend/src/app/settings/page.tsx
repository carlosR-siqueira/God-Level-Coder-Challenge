import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Configurações</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Preferências</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">Tela de configurações mínima. Aqui você poderá gerenciar integrações, usuários e preferências do sistema.</p>
        </CardContent>
      </Card>
    </div>
  );
}
