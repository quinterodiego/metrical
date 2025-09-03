# Configuración de Google Sheets API para Metrical

## 🚀 Setup de Google Cloud Console

### Paso 1: Crear Proyecto en Google Cloud
1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto:
   - Nombre: `Metrical` 
   - ID del proyecto: `metrical-reports` (o el que prefieras)
3. Asegúrate de tener el proyecto seleccionado

### Paso 2: Habilitar Google Sheets API
1. En el menú lateral, ve a **APIs & Services** > **Library**
2. Busca "Google Sheets API"
3. Haz clic en **Google Sheets API** y luego **Enable**

### Paso 3: Crear Service Account
1. Ve a **APIs & Services** > **Credentials**
2. Haz clic en **+ CREATE CREDENTIALS** > **Service account**
3. Configura el service account:
   - **Service account name**: `metrical-sheets-service`
   - **Service account ID**: `metrical-sheets-service`
   - **Description**: `Service account for Metrical Google Sheets integration`
4. Haz clic en **CREATE AND CONTINUE**
5. **Rol**: Selecciona **Editor** (o crea un rol más específico después)
6. Haz clic en **CONTINUE** y luego **DONE**

### Paso 4: Generar Key del Service Account
1. En la lista de service accounts, haz clic en el que acabas de crear
2. Ve a la pestaña **Keys**
3. Haz clic en **ADD KEY** > **Create new key**
4. Selecciona **JSON** y haz clic en **CREATE**
5. Se descargará un archivo JSON - **¡GUÁRDALO SEGURO!**

### Paso 5: Configurar Variables de Entorno
1. Copia el archivo JSON descargado a la carpeta raíz de Metrical
2. Renómbralo a `google-service-account.json`
3. Crea el archivo `.env.local` con la información del JSON

## 📄 Estructura del archivo JSON descargado

El archivo tendrá esta estructura:
```json
{
  "type": "service_account",
  "project_id": "metrical-reports",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n",
  "client_email": "metrical-sheets-service@metrical-reports.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "..."
}
```

## 🔧 Configuración en Metrical

### Variables de entorno (.env.local)
```env
# Google Sheets API
GOOGLE_SERVICE_ACCOUNT_KEY=./google-service-account.json
GOOGLE_CLIENT_EMAIL=metrical-sheets-service@metrical-reports.iam.gserviceaccount.com
GOOGLE_PROJECT_ID=metrical-reports

# NextAuth
NEXTAUTH_SECRET=your-super-secret-key-here
NEXTAUTH_URL=http://localhost:3001

# Sheets específicos
METRICAL_MASTER_SHEET_ID=1ABC123...
```

## 🧪 Test de Conexión

Una vez configurado, podremos:
1. Crear una hoja de cálculo de prueba
2. Escribir datos desde Metrical
3. Leer datos desde Metrical
4. Verificar permisos

## 🔒 Seguridad

**⚠️ IMPORTANTE:**
- Nunca subas el archivo `google-service-account.json` a git
- Agrégalo al `.gitignore`
- En producción, usa variables de entorno en lugar del archivo

## 📊 Próximos pasos

Después de esta configuración:
1. Implementar service de Google Sheets
2. Crear schemas de datos
3. Setup de hojas de ejemplo
4. Testing de operaciones CRUD

---

## 🆘 Troubleshooting

**Error común: "Sheets API has not been used"**
- Asegúrate de habilitar Google Sheets API en el proyecto correcto

**Error: "Invalid credentials"**
- Verifica que el path del archivo JSON sea correcto
- Confirma que las variables de entorno estén bien configuradas

**Error: "Permission denied"**
- Asegúrate de que el service account tenga permisos
- Verifica que estés usando el proyecto correcto
