function normalizarTexto(texto) {
  return String(texto ?? "").trim().toLowerCase();
}

function valorVenta(venta) {
  if (!venta) return 0;
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0;

  let total = 0;
  for (const venta of ventas) {
    total += valorVenta(venta);
  }
  return total;
}

function unidadesVendidas(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0;

  let unidades = 0;
  for (const venta of ventas) {
    unidades += venta.cantidad;
  }
  return unidades;
}

function ventaMayor(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return null;

  let mayor = ventas[0];
  let mayorValor = valorVenta(ventas[0]);

  for (const venta of ventas) {
    const actualValor = valorVenta(venta);
    if (actualValor > mayorValor) {
      mayorValor = actualValor;
      mayor = venta;
    }
  }
  return mayor;
}

function ticketPromedio(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0;

  let total = 0;
  let ventasValidas = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      ventasValidas += 1;
    }
  }

  if (ventasValidas === 0) return 0;
  return total / ventasValidas;
}

function ventasPorCiudad(ventas, ciudad) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0;

  const ciudadBuscada = normalizarTexto(ciudad);
  let totalCiudad = 0;

  for (const venta of ventas) {
    if (normalizarTexto(venta.ciudad) === ciudadBuscada) {
      totalCiudad += valorVenta(venta);
    }
  }

  return totalCiudad;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad
};