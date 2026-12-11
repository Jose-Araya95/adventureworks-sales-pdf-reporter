const path = require('path');
const { obtenerVentasPorRango } = require('./src/db');
const { generarReportePDF, cerrarJsreport } = require('./src/reportService');

async function main() {
  const rangosPrueba = [
    {
      nombre: 'Rango1_S2_2024',
      fechaInicio: '2024-07-01',
      fechaFin: '2024-12-31'
    },
    {
      nombre: 'Rango2_S1_2025',
      fechaInicio: '2025-01-01',
      fechaFin: '2025-06-29'
    }
  ];

  try {
    for (const rango of rangosPrueba) {
      console.log(`\nConsultando AdventureWorks2025 (${rango.fechaInicio} a ${rango.fechaFin})...`);
      const registros = await obtenerVentasPorRango(rango.fechaInicio, rango.fechaFin);
      console.log(` -> Registros agrupados obtenidos: ${registros.length}`);

      const rutaPDF = path.join(__dirname, 'output', `Reporte_Ventas_${rango.nombre}.pdf`);
      await generarReportePDF({
        fechaInicio: rango.fechaInicio,
        fechaFin: rango.fechaFin,
        registros,
        rutaSalida: rutaPDF
      });
      console.log(` -> PDF generado exitosamente en: ${rutaPDF}`);
    }
  } catch (error) {
    console.error('Error generando reportes:', error);
  } finally {
    await cerrarJsreport();
  }
}

main();