import { ArrowLeft, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function GoogleSetupPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Link href="/setup" className="flex items-center text-blue-600 hover:text-blue-700 mr-4">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Volver al Setup
          </Link>
          <h1 className="text-xl font-semibold text-gray-900">Configuración de Google Cloud</h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-lg shadow p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            🚀 Configuración de Google Sheets API
          </h1>

          {/* Paso 1 */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">1</span>
              Crear Proyecto en Google Cloud
            </h2>
            <div className="ml-11 space-y-3">
              <p>1. Ve a <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline inline-flex items-center">Google Cloud Console <ExternalLink className="h-4 w-4 ml-1" /></a></p>
              <p>2. Crea un nuevo proyecto:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li><strong>Nombre:</strong> <code className="bg-gray-100 px-2 py-1 rounded">Metrical</code></li>
                <li><strong>ID del proyecto:</strong> <code className="bg-gray-100 px-2 py-1 rounded">metrical-reports</code> (o el que prefieras)</li>
              </ul>
              <p>3. Asegúrate de tener el proyecto seleccionado</p>
            </div>
          </div>

          {/* Paso 2 */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">2</span>
              Habilitar Google Sheets API
            </h2>
            <div className="ml-11 space-y-3">
              <p>1. En el menú lateral, ve a <strong>APIs & Services</strong> &gt; <strong>Library</strong></p>
              <p>2. Busca &quot;Google Sheets API&quot;</p>
              <p>3. Haz clic en <strong>Google Sheets API</strong> y luego <strong>Enable</strong></p>
            </div>
          </div>

          {/* Paso 3 */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">3</span>
              Crear Service Account
            </h2>
            <div className="ml-11 space-y-3">
              <p>1. Ve a <strong>APIs & Services</strong> &gt; <strong>Credentials</strong></p>
              <p>2. Haz clic en <strong>+ CREATE CREDENTIALS</strong> &gt; <strong>Service account</strong></p>
              <p>3. Configura el service account:</p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li><strong>Service account name:</strong> <code className="bg-gray-100 px-2 py-1 rounded">metrical-sheets-service</code></li>
                <li><strong>Service account ID:</strong> <code className="bg-gray-100 px-2 py-1 rounded">metrical-sheets-service</code></li>
                <li><strong>Description:</strong> Service account for Metrical Google Sheets integration</li>
              </ul>
              <p>4. Haz clic en <strong>CREATE AND CONTINUE</strong></p>
              <p>5. <strong>Rol:</strong> Selecciona <strong>Editor</strong> (o crea un rol más específico después)</p>
              <p>6. Haz clic en <strong>CONTINUE</strong> y luego <strong>DONE</strong></p>
            </div>
          </div>

          {/* Paso 4 */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">4</span>
              Generar Key del Service Account
            </h2>
            <div className="ml-11 space-y-3">
              <p>1. En la lista de service accounts, haz clic en el que acabas de crear</p>
              <p>2. Ve a la pestaña <strong>Keys</strong></p>
              <p>3. Haz clic en <strong>ADD KEY</strong> &gt; <strong>Create new key</strong></p>
              <p>4. Selecciona <strong>JSON</strong> y haz clic en <strong>CREATE</strong></p>
              <p>5. Se descargará un archivo JSON - <strong className="text-red-600">¡GUÁRDALO SEGURO!</strong></p>
            </div>
          </div>

          {/* Paso 5 */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-3">5</span>
              Configurar en Metrical
            </h2>
            <div className="ml-11 space-y-4">
              <p>1. Copia el archivo JSON descargado a la carpeta raíz de Metrical</p>
              <p>2. Renómbralo a <code className="bg-gray-100 px-2 py-1 rounded">google-service-account.json</code></p>
              <p>3. Crea el archivo <code className="bg-gray-100 px-2 py-1 rounded">.env.local</code> con esta información:</p>
              
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                <pre>{`# Google Sheets API
GOOGLE_SERVICE_ACCOUNT_KEY=./google-service-account.json
GOOGLE_CLIENT_EMAIL=metrical-sheets-service@metrical-reports.iam.gserviceaccount.com
GOOGLE_PROJECT_ID=metrical-reports

# NextAuth
NEXTAUTH_SECRET=your-super-secret-key-here
NEXTAUTH_URL=http://localhost:3001

# WhatsApp API (opcional)
WHATSAPP_API_KEY=your-whatsapp-api-key
WHATSAPP_API_URL=https://api.whatsapp.com

# Database (cuando migres de Sheets)
DATABASE_URL=postgresql://...`}</pre>
              </div>
            </div>
          </div>

          {/* Estructura del JSON */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              📄 Estructura del archivo JSON
            </h2>
            <p className="mb-4">El archivo descargado tendrá esta estructura:</p>
            <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
              <pre>{`{
  "type": "service_account",
  "project_id": "metrical-reports",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n",
  "client_email": "metrical-sheets-service@metrical-reports.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "..."
}`}</pre>
            </div>
          </div>

          {/* Seguridad */}
          <div className="mb-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-semibold text-red-900 mb-3">🔒 IMPORTANTE - Seguridad</h3>
              <ul className="space-y-2 text-red-800">
                <li>• Nunca subas el archivo <code className="bg-red-100 px-1 rounded">google-service-account.json</code> a git</li>
                <li>• Ya está agregado al <code className="bg-red-100 px-1 rounded">.gitignore</code></li>
                <li>• En producción, usa variables de entorno en lugar del archivo</li>
              </ul>
            </div>
          </div>

          {/* Próximos pasos */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              🧪 Test de Configuración
            </h2>
            <p className="mb-4">Una vez configurado todo:</p>
            <ol className="list-decimal list-inside space-y-2">
              <li>Reinicia el servidor de desarrollo de Metrical</li>
              <li>Ve a la <Link href="/setup" className="text-blue-600 hover:underline">página de setup</Link></li>
              <li>Usa el botón &quot;Testear Conexión&quot;</li>
              <li>Crea una hoja de ejemplo</li>
            </ol>
          </div>

          {/* Troubleshooting */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="font-semibold text-yellow-900 mb-3">🆘 Problemas comunes</h3>
            <div className="space-y-3 text-yellow-800">
              <div>
                <strong>Error: &quot;Sheets API has not been used&quot;</strong>
                <p className="text-sm">Asegúrate de habilitar Google Sheets API en el proyecto correcto</p>
              </div>
              <div>
                <strong>Error: &quot;Invalid credentials&quot;</strong>
                <p className="text-sm">Verifica que el path del archivo JSON sea correcto y las variables de entorno estén bien configuradas</p>
              </div>
              <div>
                <strong>Error: &quot;Permission denied&quot;</strong>
                <p className="text-sm">Asegúrate de que el service account tenga permisos y estés usando el proyecto correcto</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link href="/setup" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-flex items-center">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver al Setup para testear
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
