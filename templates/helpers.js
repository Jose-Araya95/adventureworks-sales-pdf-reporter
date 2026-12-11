function agruparPorCategoria(registros) {
  const mapa = new Map();

  for (const item of registros) {
    if (!mapa.has(item.Categoria)) {
      mapa.set(item.Categoria, {
        categoria: item.Categoria,
        productos: [],
        subtotalCantidad: 0,
        subtotalMonto: 0
      });
    }
    const grupo = mapa.get(item.Categoria);
    grupo.productos.push(item);
    grupo.subtotalCantidad += Number(item.CantidadTotalVendida);
    grupo.subtotalMonto += Number(item.MontoTotalVentas);
  }

  const categorias = Array.from(mapa.values());
  for (const cat of categorias) {
    cat.productos.sort((a, b) => Number(b.MontoTotalVentas) - Number(a.MontoTotalVentas));
  }
  return categorias;
}

function calcularPrecioPromedio(montoTotal, cantidadTotal) {
  const cant = Number(cantidadTotal);
  if (!cant || cant <= 0) return '$0.00';
  const promedio = Number(montoTotal) / cant;
  return formatearMoneda(promedio);
}

function clasificarVenta(cantidadTotal) {
  return Number(cantidadTotal) > 500 ? 'Alta Venta' : 'Baja Venta';
}

function esAltaVenta(cantidadTotal) {
  return Number(cantidadTotal) > 500;
}

function formatearMoneda(valor) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(Number(valor || 0));
}

function formatearEntero(valor) {
  return new Intl.NumberFormat('en-US').format(Number(valor || 0));
}

function fechaActual() {
  return new Date().toLocaleDateString('es-CR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function totalGeneralMonto(registros) {
  const total = registros.reduce((acc, r) => acc + Number(r.MontoTotalVentas), 0);
  return formatearMoneda(total);
}

function totalGeneralUnidades(registros) {
  const total = registros.reduce((acc, r) => acc + Number(r.CantidadTotalVendida), 0);
  return formatearEntero(total);
}

function numeroPagina(options) {
  const pdf = options && options.data && options.data.root && options.data.root.$pdf;
  return pdf ? pdf.pageNumber : 1;
}

function totalPaginas(options) {
  const pdf = options && options.data && options.data.root && options.data.root.$pdf;
  return pdf && pdf.pages ? pdf.pages.length : 1;
}