import { google, sheets_v4 } from 'googleapis';
import { GoogleAuth } from 'google-auth-library';

interface MetricalSheet {
  spreadsheetId: string;
  sheetName: string;
}

interface BusinessMetrics {
  date: string;
  sales: number;
  orders: number;
  customers: number;
  avgTicket: number;
  topProducts: Array<{
    name: string;
    units: number;
    revenue: number;
  }>;
}

export class GoogleSheetsService {
  private sheets: sheets_v4.Sheets;
  private auth: GoogleAuth;

  constructor() {
    try {
      // Initialize Google Sheets API
      this.auth = new google.auth.GoogleAuth({
        keyFile: process.env.GOOGLE_SERVICE_ACCOUNT_KEY,
        scopes: [
          'https://www.googleapis.com/auth/spreadsheets',
          'https://www.googleapis.com/auth/drive.file'
        ],
      });
      
      this.sheets = google.sheets({ version: 'v4', auth: this.auth });
    } catch (error) {
      console.error('Error initializing Google Sheets service:', error);
      throw new Error('Failed to initialize Google Sheets API');
    }
  }

  /**
   * Crear una nueva hoja de cálculo para un cliente
   */
  async createClientSpreadsheet(clientName: string): Promise<MetricalSheet> {
    try {
      const title = `Metrical - ${clientName} - ${new Date().getFullYear()}`;
      
      const response = await this.sheets.spreadsheets.create({
        requestBody: {
          properties: {
            title,
          },
          sheets: [
            {
              properties: {
                title: 'Métricas Diarias',
                gridProperties: {
                  rowCount: 1000,
                  columnCount: 10
                }
              }
            },
            {
              properties: {
                title: 'Productos',
                gridProperties: {
                  rowCount: 1000,
                  columnCount: 5
                }
              }
            },
            {
              properties: {
                title: 'Configuración',
                gridProperties: {
                  rowCount: 100,
                  columnCount: 3
                }
              }
            }
          ]
        },
      });

      if (!response.data.spreadsheetId) {
        throw new Error('No spreadsheet ID returned');
      }

      // Configurar headers en las hojas
      await this.setupSheetHeaders(response.data.spreadsheetId);
      
      return {
        spreadsheetId: response.data.spreadsheetId,
        sheetName: 'Métricas Diarias'
      };
    } catch (error) {
      console.error('Error creating client spreadsheet:', error);
      throw new Error(`Failed to create spreadsheet for ${clientName}`);
    }
  }

  /**
   * Configurar headers en las hojas nuevas
   */
  private async setupSheetHeaders(spreadsheetId: string): Promise<void> {
    try {
      // Headers para Métricas Diarias
      await this.appendData(spreadsheetId, 'Métricas Diarias!A1:J1', [
        ['Fecha', 'Ventas', 'Órdenes', 'Clientes', 'Ticket Promedio', 'Producto Top', 'Unidades Top', 'Revenue Top', 'Notas', 'Enviado']
      ]);

      // Headers para Productos
      await this.appendData(spreadsheetId, 'Productos!A1:E1', [
        ['Fecha', 'Producto', 'Unidades', 'Precio Unitario', 'Revenue Total']
      ]);

      // Headers para Configuración
      await this.appendData(spreadsheetId, 'Configuración!A1:C1', [
        ['Configuración', 'Valor', 'Descripción']
      ]);

      // Configuraciones iniciales
      await this.appendData(spreadsheetId, 'Configuración!A2:C5', [
        ['hora_reporte', '20:00', 'Hora diaria para enviar reportes'],
        ['email_cliente', '', 'Email del cliente para reportes'],
        ['whatsapp_numero', '', 'Número de WhatsApp del cliente'],
        ['activo', 'true', 'Si los reportes están activos']
      ]);
    } catch (error) {
      console.error('Error setting up sheet headers:', error);
      throw error;
    }
  }

  /**
   * Agregar métricas diarias
   */
  async addDailyMetrics(spreadsheetId: string, metrics: BusinessMetrics): Promise<void> {
    try {
      const topProduct = metrics.topProducts[0] || { name: '', units: 0, revenue: 0 };
      
      const values = [[
        metrics.date,
        metrics.sales.toString(),
        metrics.orders.toString(),
        metrics.customers.toString(),
        metrics.avgTicket.toString(),
        topProduct.name,
        topProduct.units.toString(),
        topProduct.revenue.toString(),
        '', // Notas
        'false' // Enviado
      ]];

      await this.appendData(spreadsheetId, 'Métricas Diarias!A:J', values);
    } catch (error) {
      console.error('Error adding daily metrics:', error);
      throw error;
    }
  }

  /**
   * Obtener métricas de los últimos días
   */
  async getRecentMetrics(spreadsheetId: string, days: number = 7): Promise<BusinessMetrics[]> {
    try {
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId,
        range: 'Métricas Diarias!A2:J', // Skip header
      });

      const rows = response.data.values || [];
      
      // Tomar las últimas filas
      const recentRows = rows.slice(-days);
      
      return recentRows.map(row => ({
        date: row[0] || '',
        sales: parseFloat(row[1]) || 0,
        orders: parseInt(row[2]) || 0,
        customers: parseInt(row[3]) || 0,
        avgTicket: parseFloat(row[4]) || 0,
        topProducts: [{
          name: row[5] || '',
          units: parseInt(row[6]) || 0,
          revenue: parseFloat(row[7]) || 0
        }]
      }));
    } catch (error) {
      console.error('Error getting recent metrics:', error);
      throw error;
    }
  }

  /**
   * Función base para agregar datos
   */
  async appendData(spreadsheetId: string, range: string, values: string[][]): Promise<void> {
    try {
      await this.sheets.spreadsheets.values.append({
        spreadsheetId,
        range,
        valueInputOption: 'RAW',
        requestBody: {
          values,
        },
      });
    } catch (error) {
      console.error('Error appending data:', error);
      throw error;
    }
  }

  /**
   * Función base para leer datos
   */
  async readData(spreadsheetId: string, range: string): Promise<string[][]> {
    try {
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId,
        range,
      });
      
      return response.data.values || [];
    } catch (error) {
      console.error('Error reading data:', error);
      throw error;
    }
  }

  /**
   * Compartir hoja con el email del cliente
   */
  async shareWithClient(spreadsheetId: string, clientEmail: string): Promise<void> {
    try {
      const drive = google.drive({ version: 'v3', auth: this.auth });
      
      await drive.permissions.create({
        fileId: spreadsheetId,
        requestBody: {
          role: 'reader',
          type: 'user',
          emailAddress: clientEmail,
        },
      });
    } catch (error) {
      console.error('Error sharing spreadsheet:', error);
      throw error;
    }
  }

  /**
   * Test de conexión
   */
  async testConnection(): Promise<{ success: boolean; message: string }> {
    try {
      // Intentar crear una hoja de prueba
      const testSheet = await this.createClientSpreadsheet('Test Connection');
      
      // Intentar escribir datos de prueba
      await this.addDailyMetrics(testSheet.spreadsheetId, {
        date: new Date().toISOString().split('T')[0],
        sales: 100000,
        orders: 15,
        customers: 12,
        avgTicket: 6666.67,
        topProducts: [
          { name: 'Producto Test', units: 5, revenue: 25000 }
        ]
      });

      // Intentar leer los datos
      const metrics = await this.getRecentMetrics(testSheet.spreadsheetId, 1);
      
      if (metrics.length > 0) {
        return {
          success: true,
          message: `Conexión exitosa. Hoja de prueba creada: ${testSheet.spreadsheetId}`
        };
      } else {
        return {
          success: false,
          message: 'No se pudieron leer los datos de prueba'
        };
      }
    } catch (error) {
      return {
        success: false,
        message: `Error de conexión: ${error}`
      };
    }
  }
}
