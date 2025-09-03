import { BarChart3, Users, TrendingUp, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Metrical</h1>
          </div>
          <nav className="flex items-center space-x-6">
            <a href="#features" className="text-gray-600 hover:text-blue-600">Características</a>
            <a href="#pricing" className="text-gray-600 hover:text-blue-600">Precios</a>
            <Link href="/setup" className="text-gray-600 hover:text-blue-600">Setup</Link>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Comenzar
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Métricas automáticas para tu negocio
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Recibe reportes automáticos de tu negocio por email y WhatsApp. 
          Sin complicaciones, sin configuraciones complejas.
        </p>
        <div className="flex justify-center space-x-4 mb-12">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700">
            Probar Gratis
          </button>
          <Link href="/demo" className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg text-lg hover:bg-gray-50">
            Ver Demo
          </Link>
        </div>
        
        {/* Demo Image Placeholder */}
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-4xl mx-auto">
          <div className="bg-gray-100 h-96 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <BarChart3 className="h-24 w-24 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Dashboard Demo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            ¿Por qué elegir Metrical?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Setup en minutos</h3>
              <p className="text-gray-600">
                Conecta tu sistema existente y comienza a recibir reportes en menos de 10 minutos.
              </p>
            </div>
            <div className="text-center p-6">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Para todos los negocios</h3>
              <p className="text-gray-600">
                Farmacias, ferreterías, consultorios. Adaptamos los reportes a tu tipo de negocio.
              </p>
            </div>
            <div className="text-center p-6">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Reportes inteligentes</h3>
              <p className="text-gray-600">
                No solo números, sino insights que te ayudan a tomar mejores decisiones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Precios simples y transparentes
          </h2>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
            <h3 className="text-2xl font-bold mb-4">Plan Único</h3>
            <div className="text-4xl font-bold text-blue-600 mb-4">
              $50 USD<span className="text-lg text-gray-500">/mes</span>
            </div>
            <ul className="text-left space-y-3 mb-8">
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Reportes diarios automáticos
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                WhatsApp y Email
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Dashboard web
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Soporte 24/7
              </li>
            </ul>
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
              Comenzar ahora
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <BarChart3 className="h-8 w-8" />
            <span className="text-2xl font-bold">Metrical</span>
          </div>
          <p className="text-gray-400 mb-4">
            Métricas automáticas para negocios inteligentes
          </p>
          <div className="space-x-6">
            <a href="#" className="text-gray-400 hover:text-white">Términos</a>
            <a href="#" className="text-gray-400 hover:text-white">Privacidad</a>
            <a href="#" className="text-gray-400 hover:text-white">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
