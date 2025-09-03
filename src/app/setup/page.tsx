'use client';

import { useState } from 'react';
import { BarChart3, CheckCircle, XCircle, Loader2, ExternalLink, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface TestResult {
  success: boolean;
  message: string;
  data?: {
    spreadsheetId: string;
    url: string;
  };
}

export default function SetupPage() {
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionResult, setConnectionResult] = useState<TestResult | null>(null);
  const [isCreatingSheet, setIsCreatingSheet] = useState(false);
  const [createResult, setCreateResult] = useState<TestResult | null>(null);
  const [clientName, setClientName] = useState('Demo Cliente');
  const [clientEmail, setClientEmail] = useState('');

  const testConnection = async () => {
    setIsTestingConnection(true);
    setConnectionResult(null);

    try {
      const response = await fetch('/api/sheets/test');
      const result = await response.json();
      setConnectionResult(result);
    } catch (error) {
      setConnectionResult({
        success: false,
        message: `Error de red: ${error}`
      });
    } finally {
      setIsTestingConnection(false);
    }
  };

  const createClientSheet = async () => {
    setIsCreatingSheet(true);
    setCreateResult(null);

    try {
      const response = await fetch('/api/sheets/test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          clientName,
          clientEmail: clientEmail || undefined,
        }),
      });

      const result = await response.json();
      setCreateResult(result);
    } catch (error) {
      setCreateResult({
        success: false,
        message: `Error de red: ${error}`
      });
    } finally {
      setIsCreatingSheet(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Metrical</h1>
            <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-sm font-medium">SETUP</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/demo" className="text-blue-600 hover:text-blue-700">
              Ver Demo
            </Link>
            <Link href="/" className="text-blue-600 hover:text-blue-700 flex items-center">
              Volver al inicio <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header de configuración */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Configuración de Google Sheets
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Configura la integración con Google Sheets para almacenar y procesar los datos de tus clientes.
            Esta será la base de datos inicial de Metrical.
          </p>
        </div>

        {/* Guía rápida */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-blue-900 mb-3">📋 Pasos para la configuración:</h3>
          <ol className="list-decimal list-inside space-y-2 text-blue-800">
            <li>Seguir la <Link href="/docs/google-setup" className="underline">guía de configuración de Google Cloud</Link></li>
            <li>Colocar el archivo <code className="bg-blue-100 px-1 rounded">google-service-account.json</code> en la raíz del proyecto</li>
            <li>Configurar las variables de entorno en <code className="bg-blue-100 px-1 rounded">.env.local</code></li>
            <li>Testear la conexión usando el botón de abajo</li>
          </ol>
        </div>

        {/* Test de conexión */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            🔗 Test de Conexión
          </h2>
          <p className="text-gray-600 mb-4">
            Verifica que la configuración de Google Sheets API esté funcionando correctamente.
          </p>
          
          <button
            onClick={testConnection}
            disabled={isTestingConnection}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isTestingConnection ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Testeando...
              </>
            ) : (
              'Testear Conexión'
            )}
          </button>

          {/* Resultado del test */}
          {connectionResult && (
            <div className={`mt-4 p-4 rounded-lg border ${
              connectionResult.success 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center">
                {connectionResult.success ? (
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 mr-2" />
                )}
                <span className={connectionResult.success ? 'text-green-800' : 'text-red-800'}>
                  {connectionResult.message}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Crear hoja de cliente */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            📊 Crear Hoja de Cliente
          </h2>
          <p className="text-gray-600 mb-4">
            Crea una hoja de cálculo de ejemplo con la estructura que usará Metrical para cada cliente.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Cliente
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Farmacia San Martín"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email del Cliente (opcional)
              </label>
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="cliente@email.com"
              />
            </div>
          </div>

          <button
            onClick={createClientSheet}
            disabled={isCreatingSheet || !clientName}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isCreatingSheet ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Creando...
              </>
            ) : (
              'Crear Hoja de Cliente'
            )}
          </button>

          {/* Resultado de la creación */}
          {createResult && (
            <div className={`mt-4 p-4 rounded-lg border ${
              createResult.success 
                ? 'bg-green-50 border-green-200' 
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-center mb-2">
                {createResult.success ? (
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 mr-2" />
                )}
                <span className={createResult.success ? 'text-green-800' : 'text-red-800'}>
                  {createResult.message}
                </span>
              </div>
              
              {createResult.success && createResult.data && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-2">Hoja creada exitosamente:</p>
                  <a
                    href={createResult.data.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm"
                  >
                    Ver en Google Sheets <ExternalLink className="h-4 w-4 ml-1" />
                  </a>
                  <p className="text-xs text-gray-500 mt-1">
                    ID: {createResult.data.spreadsheetId}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Próximos pasos */}
        <div className="mt-8 bg-gray-100 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-3">🚀 Próximos pasos:</h3>
          <ul className="space-y-2 text-gray-700">
            <li>✅ Configurar Google Sheets API</li>
            <li>✅ Testear conexión y crear hojas de ejemplo</li>
            <li>🔲 Implementar sistema de autenticación</li>
            <li>🔲 Crear dashboard dinámico con datos reales</li>
            <li>🔲 Sistema de reportes automáticos</li>
            <li>🔲 Integración con WhatsApp</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
