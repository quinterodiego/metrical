import { NextRequest, NextResponse } from 'next/server';
import { GoogleSheetsService } from '@/lib/google-sheets';

export async function GET() {
  try {
    // Verificar que las variables de entorno estén configuradas
    if (!process.env.GOOGLE_SERVICE_ACCOUNT_KEY) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'GOOGLE_SERVICE_ACCOUNT_KEY no configurado en variables de entorno' 
        },
        { status: 500 }
      );
    }

    const sheetsService = new GoogleSheetsService();
    const result = await sheetsService.testConnection();

    return NextResponse.json(result, { 
      status: result.success ? 200 : 500 
    });
  } catch (error) {
    console.error('Error in test endpoint:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: `Error del servidor: ${error}` 
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { clientName, clientEmail } = body;

    if (!clientName) {
      return NextResponse.json(
        { success: false, message: 'clientName es requerido' },
        { status: 400 }
      );
    }

    const sheetsService = new GoogleSheetsService();
    
    // Crear hoja para el cliente
    const sheet = await sheetsService.createClientSpreadsheet(clientName);
    
    // Si se proporciona email, compartir la hoja
    if (clientEmail) {
      await sheetsService.shareWithClient(sheet.spreadsheetId, clientEmail);
    }

    // Agregar datos de ejemplo
    await sheetsService.addDailyMetrics(sheet.spreadsheetId, {
      date: new Date().toISOString().split('T')[0],
      sales: 156890,
      orders: 23,
      customers: 18,
      avgTicket: 6821,
      topProducts: [
        { name: 'Aspirina 500mg', units: 12, revenue: 15600 },
        { name: 'Paracetamol 1g', units: 8, revenue: 9600 },
        { name: 'Ibuprofeno 400mg', units: 6, revenue: 8400 }
      ]
    });

    return NextResponse.json({
      success: true,
      message: 'Hoja creada exitosamente',
      data: {
        spreadsheetId: sheet.spreadsheetId,
        url: `https://docs.google.com/spreadsheets/d/${sheet.spreadsheetId}`
      }
    });
  } catch (error) {
    console.error('Error creating client sheet:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: `Error creando hoja: ${error}` 
      },
      { status: 500 }
    );
  }
}
