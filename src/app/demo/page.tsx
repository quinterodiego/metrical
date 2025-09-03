import { BarChart3, TrendingUp, TrendingDown, Users, DollarSign, Package, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DemoPage() {
  // Datos de ejemplo para la demo
  const demoData = {
    today: {
      sales: 156890,
      orders: 23,
      customers: 18,
      avgTicket: 6821
    },
    yesterday: {
      sales: 140250,
      orders: 19,
      customers: 16,
      avgTicket: 7382
    },
    topProducts: [
      { name: "Aspirina 500mg", units: 12, revenue: 15600 },
      { name: "Paracetamol 1g", units: 8, revenue: 9600 },
      { name: "Ibuprofeno 400mg", units: 6, revenue: 8400 },
      { name: "Omeprazol 20mg", units: 4, revenue: 7200 },
      { name: "Amoxicilina 500mg", units: 3, revenue: 6300 }
    ]
  };

  const calculateGrowth = (current: number, previous: number) => {
    return ((current - previous) / previous * 100).toFixed(1);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Metrical</h1>
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-sm font-medium">DEMO</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Farmacia San Martín</span>
            <Link href="/" className="text-blue-600 hover:text-blue-700 flex items-center">
              Volver al inicio <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Demo Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <BarChart3 className="h-5 w-5 text-blue-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Vista Demo:</strong> Estos son datos de ejemplo que muestran cómo se vería tu dashboard real de Metrical.
                Los reportes se actualizarían automáticamente con tus datos reales.
              </p>
            </div>
          </div>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ventas Hoy</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(demoData.today.sales)}</p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600 font-medium">
                +{calculateGrowth(demoData.today.sales, demoData.yesterday.sales)}%
              </span>
              <span className="text-sm text-gray-500 ml-1">vs ayer</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pedidos</p>
                <p className="text-2xl font-bold text-gray-900">{demoData.today.orders}</p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600 font-medium">
                +{calculateGrowth(demoData.today.orders, demoData.yesterday.orders)}%
              </span>
              <span className="text-sm text-gray-500 ml-1">vs ayer</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Clientes</p>
                <p className="text-2xl font-bold text-gray-900">{demoData.today.customers}</p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600 font-medium">
                +{calculateGrowth(demoData.today.customers, demoData.yesterday.customers)}%
              </span>
              <span className="text-sm text-gray-500 ml-1">vs ayer</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ticket Promedio</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(demoData.today.avgTicket)}</p>
              </div>
              <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center">
              <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
              <span className="text-sm text-red-600 font-medium">
                {calculateGrowth(demoData.today.avgTicket, demoData.yesterday.avgTicket)}%
              </span>
              <span className="text-sm text-gray-500 ml-1">vs ayer</span>
            </div>
          </div>
        </div>

        {/* Charts and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Products */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Productos Más Vendidos</h3>
            <div className="space-y-4">
              {demoData.topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-blue-600 font-semibold">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">{product.units} unidades</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatCurrency(product.revenue)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* WhatsApp Report Preview */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Reporte por WhatsApp</h3>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-sm font-bold">M</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Metrical Bot</p>
                  <p className="text-xs text-gray-500">Hoy a las 20:00</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-sm">
                <p className="text-sm">
                  📊 <strong>REPORTE DIARIO - Farmacia San Martín</strong><br/>
                  📅 {new Date().toLocaleDateString('es-AR')}<br/><br/>
                  💰 <strong>Ventas hoy:</strong> {formatCurrency(demoData.today.sales)}<br/>
                  📈 <strong>vs ayer:</strong> +{calculateGrowth(demoData.today.sales, demoData.yesterday.sales)}%<br/>
                  🛒 <strong>Pedidos:</strong> {demoData.today.orders}<br/>
                  👥 <strong>Clientes:</strong> {demoData.today.customers}<br/><br/>
                  🏆 <strong>Top producto:</strong> {demoData.topProducts[0].name} ({demoData.topProducts[0].units} unidades)<br/><br/>
                  ✨ <strong>¡Gran día!</strong> Superaste las ventas de ayer por {formatCurrency(demoData.today.sales - demoData.yesterday.sales)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-blue-600 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            ¿Te gusta lo que ves?
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Este dashboard se actualizaría automáticamente con los datos reales de tu negocio. 
            Configura Metrical en menos de 10 minutos y comienza a recibir reportes como este.
          </p>
          <div className="flex justify-center space-x-4">
            <Link 
              href="/"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Comenzar Ahora
            </Link>
            <Link 
              href="/"
              className="border border-blue-400 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Más Información
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
