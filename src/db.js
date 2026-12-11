const sql = require('mssql/msnodesqlv8');

const drivers = ['ODBC Driver 18 for SQL Server', 'ODBC Driver 17 for SQL Server'];

async function conectarDB() {
  let ultimoError;
  for (const driver of drivers) {
    try {
      const pool = await new sql.ConnectionPool({
        connectionString: `Driver={${driver}};Server=(localdb)\\MSSQLLocalDB;Database=AdventureWorks2025;Trusted_Connection=yes;TrustServerCertificate=yes;`
      }).connect();
      return pool;
    } catch (err) {
      ultimoError = err;
    }
  }
  throw ultimoError;
}

async function obtenerVentasPorRango(fechaInicio, fechaFin) {
  const pool = await conectarDB();
  try {
    const query = `
      SELECT 
          pc.Name AS Categoria,
          p.Name AS Producto,
          SUM(sod.OrderQty) AS CantidadTotalVendida,
          CAST(SUM(sod.LineTotal) AS DECIMAL(18, 2)) AS MontoTotalVentas
      FROM Sales.SalesOrderHeader AS soh
      INNER JOIN Sales.SalesOrderDetail AS sod 
          ON soh.SalesOrderID = sod.SalesOrderID
      INNER JOIN Production.Product AS p 
          ON sod.ProductID = p.ProductID
      INNER JOIN Production.ProductSubcategory AS ps 
          ON p.ProductSubcategoryID = ps.ProductSubcategoryID
      INNER JOIN Production.ProductCategory AS pc 
          ON ps.ProductCategoryID = pc.ProductCategoryID
      WHERE CAST(soh.OrderDate AS DATE) BETWEEN @FechaInicio AND @FechaFin
      GROUP BY 
          pc.Name, 
          p.Name
      ORDER BY 
          pc.Name ASC,
          MontoTotalVentas DESC;
    `;

    const result = await pool.request()
      .input('FechaInicio', sql.Date, fechaInicio)
      .input('FechaFin', sql.Date, fechaFin)
      .query(query);

    return result.recordset;
  } finally {
    await pool.close();
  }
}

module.exports = { obtenerVentasPorRango };