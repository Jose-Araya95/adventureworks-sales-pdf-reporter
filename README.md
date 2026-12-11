# Reporte Automatizado de Ventas - AdventureWorks2025

Sistema de generacion automatizada de reportes ejecutivos en PDF utilizando **Node.js**, **SQL Server** (AdventureWorks2025) y **jsreport** (Handlebars + Chrome PDF).

## Caracteristicas Principales
- Extraccion parametrizada por rango de fechas mediante procedimiento almacenado (dbo.usp_ReporteVentasPorProducto).
- Agrupacion dinamica por categoria con calculo de subtotales y totales generales.
- Calculo de precio promedio ponderado por unidad y clasificacion automatica de desempeno (Alta Venta > 500 uds. / Baja Venta <= 500 uds.).
- Control de paginacion en impresion y encabezado corporativo vectorial.

## Ejecucion
1. Configurar las credenciales de SQL Server en .env.
2. Instalar dependencias: npm install
3. Generar reportes PDF: npm start