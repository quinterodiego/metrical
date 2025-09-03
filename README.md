# Metrical

**Métricas automáticas para tu negocio**

Metrical es una plataforma SaaS que permite a las pequeñas y medianas empresas recibir reportes automáticos de sus métricas de negocio por email y WhatsApp. Conecta fácilmente con sistemas existentes y proporciona insights valiosos sin complicaciones técnicas.

## 🚀 Características principales

- **Reportes automáticos**: Recibe métricas diarias por email y WhatsApp
- **Dashboard web**: Visualiza todos tus datos en tiempo real
- **Integración fácil**: Conecta con Google Sheets y otros sistemas
- **Multi-tenant**: Cada cliente tiene su propio espacio seguro
- **Sin configuración compleja**: Setup en menos de 10 minutos

## 🛠 Stack tecnológico

- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Base de datos**: Google Sheets (inicial) → Supabase (escalable)
- **Autenticación**: NextAuth.js
- **Hosting**: Vercel
- **Integraciones**: Google Sheets API, WhatsApp Business API

## 🏃‍♂️ Instalación y desarrollo

### Prerequisitos

- Node.js 18+
- npm o pnpm
- Cuenta de Google (para Google Sheets API)

### Setup local

1. Clona el repositorio:
```bash
git clone https://github.com/tuusuario/metrical.git
cd metrical
```

2. Instala dependencias:
```bash
npm install
```

3. Configura variables de entorno:
```bash
cp .env.example .env.local
```

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:3001](http://localhost:3001) en tu navegador

## 🌍 Variables de entorno

Crea un archivo `.env.local` con las siguientes variables:

```env
# Google Sheets API
GOOGLE_SERVICE_ACCOUNT_KEY=path/to/service-account.json
GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com

# NextAuth
NEXTAUTH_SECRET=your-super-secret-key
NEXTAUTH_URL=http://localhost:3001

# WhatsApp API (opcional)
WHATSAPP_API_KEY=your-whatsapp-api-key
WHATSAPP_API_URL=https://api.whatsapp.com

# Database (cuando migres de Sheets)
DATABASE_URL=postgresql://...
```

## 📊 Modelo de negocio

- **Precio**: $50 USD/mes por cliente
- **Target**: Pequeñas y medianas empresas (farmacias, ferreterías, consultorios)
- **Propuesta de valor**: Automatización de reportes sin complejidad técnica

## 🚀 Roadmap

### Fase 1 - MVP (Actual)
- [x] Landing page
- [x] Integración con Google Sheets
- [ ] Dashboard básico
- [ ] Reportes por email
- [ ] Sistema de autenticación

### Fase 2 - Crecimiento
- [ ] Integración WhatsApp
- [ ] Múltiples tipos de reportes
- [ ] Onboarding automático
- [ ] Billing automático

### Fase 3 - Escalamiento
- [ ] Migración a Supabase
- [ ] API para integraciones
- [ ] Reportes personalizados
- [ ] Analytics avanzados

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -am 'Agrega nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

- Sitio web: [metrical.com.ar](https://metrical.com.ar)
- Email: contacto@metrical.com.ar
- Twitter: [@MetricalApp](https://twitter.com/MetricalApp)

---

Hecho con ❤️ para ayudar a las pequeñas empresas a tomar mejores decisiones con sus datos.
