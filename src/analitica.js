function normalizarTexto(texto) {
  return String(texto ?? "").trim().toLowerCase()
}

function valorVenta(venta) {
  if (!venta) return 0
  return venta.cantidad * venta.precio
}

function totalVendido(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  let total = 0
  for (const venta of ventas) {
    total += valorVenta(venta)
  }
  return total
}

function unidadesVendidas(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  let unidades = 0
  for (const venta of ventas) {
    unidades += venta.cantidad
  }
  return unidades
}

function ventaMayor(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return null

  let mayor = ventas[0]
  let mayorValor = valorVenta(ventas[0])

  for (const venta of ventas) {
    const actualValor = valorVenta(venta)
    if (actualValor > mayorValor) {
      mayorValor = actualValor
      mayor = venta
    }
  }
  return mayor
}

function ticketPromedio(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  let total = 0
  let ventasValidas = 0

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta)
      ventasValidas += 1
    }
  }

  if (ventasValidas === 0) return 0
  return total / ventasValidas
}

function ventasPorCiudad(ventas, ciudad) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  const ciudadBuscada = normalizarTexto(ciudad)
  let totalCiudad = 0

  for (const venta of ventas) {
    if (normalizarTexto(venta.ciudad) === ciudadBuscada) {
      totalCiudad += valorVenta(venta)
    }
  }

  return totalCiudad
}


function normalizarCiudad(ciudad) {
  const limpia = String(ciudad ?? "").trim()
  if (!limpia) return ""
  return limpia.charAt(0).toUpperCase() + limpia.slice(1).toLowerCase()
}

function totalVendidoM(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  return ventas
    .map((venta) => valorVenta(venta))
    .reduce((acumulado, monto) => acumulado + monto, 0)
}

function unidadesVendidasM(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  return ventas
    .map((venta) => venta.cantidad)
    .reduce((acumulado, cantidad) => acumulado + cantidad, 0)
}

function ventasPorCiudadM(ventas, ciudad) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  const ciudadBuscada = normalizarTexto(ciudad)

  return ventas
    .filter((venta) => normalizarTexto(venta.ciudad) === ciudadBuscada)
    .map((venta) => valorVenta(venta))
    .reduce((acumulado, monto) => acumulado + monto, 0)
}

function totalPorCiudad(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return {}

  return ventas.reduce((diccionario, venta) => {
    const ciudadKey = normalizarCiudad(venta.ciudad)
    if (!ciudadKey) return diccionario

    diccionario[ciudadKey] = (diccionario[ciudadKey] ?? 0) + valorVenta(venta)
    return diccionario
  }, {})
}

function unidadesPorProducto(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return {}

  return ventas.reduce((diccionario, venta) => {
    const productoKey = String(venta.producto ?? "").trim()
    if (!productoKey) return diccionario

    diccionario[productoKey] = (diccionario[productoKey] ?? 0) + venta.cantidad
    return diccionario
  }, {})
}

function topProductosPorValor(ventas, k = 3) {
  if (!Array.isArray(ventas) || ventas.length === 0 || k <= 0) return [];

  // Copia superficial para no alterar el orden original del arreglo ventas
  const copiaVentas = [...ventas]

  const acumuladoPorProducto = copiaVentas.reduce((diccionario, venta) => {
    const productoKey = String(venta.producto ?? "").trim()
    if (!productoKey) return diccionario

    diccionario[productoKey] = (diccionario[productoKey] ?? 0) + valorVenta(venta);
    return diccionario
  }, {})

  return Object.entries(acumuladoresOrdenables(acumuladoPorProducto))
    .sort(([, valorA], [, valorB]) => valorB - valorA)
    .slice(0, k)
    .map(([producto, valorTotal]) => ({ producto, valorTotal }))
}

function acumuladoresOrdenables(obj) {
  return obj
}

/*--------------------------------*/

function normalizarTexto(texto) {
  return String(texto ?? "").trim().toLowerCase()
}

function normalizarCiudad(ciudad) {
  const limpia = String(ciudad ?? "").trim()
  if (!limpia) return ""
  return limpia.charAt(0).toUpperCase() + limpia.slice(1).toLowerCase()
}

function valorVenta(venta) {
  if (!venta) return 0
  return venta.cantidad * venta.precio
}

function totalVendido(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  let total = 0
  for (const venta of ventas) {
    total += valorVenta(venta)
  }
  return total
}

function unidadesVendidas(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  let unidades = 0
  for (const venta of ventas) {
    unidades += venta.cantidad
  }
  return unidades
}

function ventaMayor(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return null

  let mayor = ventas[0]
  let mayorValor = valorVenta(ventas[0])

  for (const venta of ventas) {
    const actualValor = valorVenta(venta)
    if (actualValor > mayorValor) {
      mayorValor = actualValor
      mayor = venta
    }
  }
  return mayor
}

function ticketPromedio(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  let total = 0
  let ventasValidas = 0

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta)
      ventasValidas += 1
    }
  }

  if (ventasValidas === 0) return 0
  return total / ventasValidas
}

function ventasPorCiudad(ventas, ciudad) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  const ciudadBuscada = normalizarTexto(ciudad)
  let totalCiudad = 0

  for (const venta of ventas) {
    if (normalizarTexto(venta.ciudad) === ciudadBuscada) {
      totalCiudad += valorVenta(venta)
    }
  }

  return totalCiudad
}

function totalVendidoM(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  return ventas
    .map((venta) => valorVenta(venta))
    .reduce((acumulado, monto) => acumulado + monto, 0)
}

function unidadesVendidasM(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  return ventas
    .map((venta) => venta.cantidad)
    .reduce((acumulado, cantidad) => acumulado + cantidad, 0)
}

function ventasPorCiudadM(ventas, ciudad) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  const ciudadBuscada = normalizarTexto(ciudad)

  return ventas
    .filter((venta) => normalizarTexto(venta.ciudad) === ciudadBuscada)
    .map((venta) => valorVenta(venta))
    .reduce((acumulado, monto) => acumulado + monto, 0)
}

function totalPorCiudad(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return {}

  return ventas.reduce((diccionario, venta) => {
    const ciudadKey = normalizarCiudad(venta.ciudad)
    if (!ciudadKey) return diccionario

    diccionario[ciudadKey] = (diccionario[ciudadKey] ?? 0) + valorVenta(venta)
    return diccionario
  }, {})
}

function unidadesPorProducto(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return {}

  return ventas.reduce((diccionario, venta) => {
    const productoKey = String(venta.producto ?? "").trim()
    if (!productoKey) return diccionario

    diccionario[productoKey] = (diccionario[productoKey] ?? 0) + venta.cantidad
    return diccionario
  }, {})
}

function topProductosPorValor(ventas, k = 3) {
  if (!Array.isArray(ventas) || ventas.length === 0 || k <= 0) return []

  const copiaVentas = [...ventas]

  const acumuladoPorProducto = copiaVentas.reduce((diccionario, venta) => {
    const productoKey = String(venta.producto ?? "").trim()
    if (!productoKey) return diccionario

    diccionario[productoKey] = (diccionario[productoKey] ?? 0) + valorVenta(venta)
    return diccionario
  }, {})

  return Object.entries(acumuladoPorProducto)
    .sort(([, valorA], [, valorB]) => valorB - valorA)
    .slice(0, k)
    .map(([producto, valorTotal]) => ({ producto, valorTotal }))
}

function ventasDelDia(ventas, fecha) {
  if (!Array.isArray(ventas)) {
    return { fecha, registros: [], total: 0, unidades: 0, ticketPromedio: 0 }
  }

  const fechaBuscada = String(fecha ?? "").trim()
  const registros = ventas.filter((venta) => String(venta.fecha).trim() === fechaBuscada)
  const total = totalVendido(registros)
  const unidades = unidadesVendidas(registros)
  const promedio = ticketPromedio(registros)

  return {
    fecha: fechaBuscada,
    registros,
    total,
    unidades,
    ticketPromedio: promedio
  }
}

/*--------------------------------*/


function primeraVenta(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return null
  return ventas[0]
}

function totalVendidoConContador(ventas, contador) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  let total = 0
  for (const venta of ventas) {
    contador.operaciones += 1
    total += valorVenta(venta)
  }
  return total
}

function ventaMayorConContador(ventas, contador) {
  if (!Array.isArray(ventas) || ventas.length === 0) return null

  let mayor = ventas[0]
  let mayorValor = valorVenta(ventas[0])
  contador.operaciones += 1

  for (let i = 1; i < ventas.length; i++) {
    contador.operaciones += 1
    const actualValor = valorVenta(ventas[i])
    contador.operaciones += 1
    if (actualValor > mayorValor) {
      mayorValor = actualValor
      mayor = ventas[i]
    }
  }
  return mayor
}

function totalPorCiudadConContador(ventas, contador) {
  if (!Array.isArray(ventas) || ventas.length === 0) return {}

  const diccionario = {}
  for (const venta of ventas) {
    contador.operaciones += 1
    const ciudadKey = normalizarCiudad(venta.ciudad)
    contador.operaciones += 1
    if (!ciudadKey) continue

    diccionario[ciudadKey] = (diccionario[ciudadKey] ?? 0) + valorVenta(venta)
  }
  return diccionario
}

/*--------------------------------*/

function clientesRecurrentes(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return []

  const recurrentes = []

  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
        recurrentes.push(ventas[i].cliente)
      }
    }
  }

  return recurrentes
}
/*--------------------------------*/

function totalCiudadCadena(ventas, ciudad) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  const ciudadBuscada = normalizarTexto(ciudad)

  return ventas
    .map((venta) => ({
      ...venta,
      ciudadNormalizada: normalizarTexto(venta.ciudad)
    }))
    .filter((item) => item.ciudadNormalizada === ciudadBuscada)
    .map((item) => valorVenta(item))
    .reduce((acumulado, monto) => acumulado + monto, 0)
}

function totalCiudadUnaPasada(ventas, ciudad) {
  if (!Array.isArray(ventas) || ventas.length === 0) return 0

  const ciudadBuscada = normalizarTexto(ciudad)
  let total = 0

  for (const venta of ventas) {
    if (normalizarTexto(venta.ciudad) === ciudadBuscada) {
      total += valorVenta(venta)
    }
  }

  return total
}

/*--------------------------------*/

function clientesRecurrentesSet(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return []

  const vistos = new Set()
  const recurrentes = new Set()

  for (const venta of ventas) {
    const cliente = String(venta.cliente ?? "").trim()
    if (!cliente) continue

    if (vistos.has(cliente)) {
      recurrentes.add(cliente)
    } else {
      vistos.add(cliente)
    }
  }

  return Array.from(recurrentes)
}

function comprasPorCliente(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return []

  const conteo = new Map()

  for (const venta of ventas) {
    const cliente = String(venta.cliente ?? "").trim()
    if (!cliente) continue

    conteo.set(cliente, (conteo.get(cliente) ?? 0) + 1)
  }

  const recurrentes = []
  for (const [cliente, totalCompras] of conteo.entries()) {
    if (totalCompras > 1) {
      recurrentes.push(cliente)
    }
  }

  return recurrentes
}

/*--------------------------------*/

function comboRegaloBruta(catalogo, valor) {
  if (!Array.isArray(catalogo) || catalogo.length < 2) return null

  const objetivo = Number(valor)
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === objetivo) {
        return [catalogo[i], catalogo[j]]
      }
    }
  }

  return null
}

function comboRegalo(catalogo, valor) {
  if (!Array.isArray(catalogo) || catalogo.length < 2) return null

  const objetivo = Number(valor)
  const vistosPorPrecio = new Map()

  for (const item of catalogo) {
    const complemento = objetivo - item.precio
    if (vistosPorPrecio.has(complemento)) {
      return [vistosPorPrecio.get(complemento), item]
    }
    if (!vistosPorPrecio.has(item.precio)) {
      vistosPorPrecio.set(item.precio, item)
    }
  }

  return null
}

function productoEstrellaPorCiudad(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return {}

  const conteoPorCiudad = new Map()

  for (const venta of ventas) {
    const ciudad = normalizarCiudad(venta.ciudad)
    const producto = String(venta.producto ?? "").trim()
    if (!ciudad || !producto) continue

    if (!conteoPorCiudad.has(ciudad)) {
      conteoPorCiudad.set(ciudad, new Map())
    }

    const productosCiudad = conteoPorCiudad.get(ciudad)
    productosCiudad.set(producto, (productosCiudad.get(producto) ?? 0) + 1)
  }

  const resultado = {}

  for (const [ciudad, productosCiudad] of conteoPorCiudad.entries()) {
    let mejorProducto = null
    let maxApariciones = 0

    for (const [producto, apariciones] of productosCiudad.entries()) {
      if (apariciones > maxApariciones) {
        maxApariciones = apariciones
        mejorProducto = producto
      }
    }

    resultado[ciudad] = mejorProducto
  }

  return resultado
}

function primerClienteUnico(ventas) {
  if (!Array.isArray(ventas) || ventas.length === 0) return null

  const frecuencias = new Map()

  for (const venta of ventas) {
    const cliente = String(venta.cliente ?? "").trim()
    if (!cliente) continue
    frecuencias.set(cliente, (frecuencias.get(cliente) ?? 0) + 1)
  }

  for (const venta of ventas) {
    const cliente = String(venta.cliente ?? "").trim()
    if (cliente && frecuencias.get(cliente) === 1) {
      return cliente
    }
  }

  return null
}

/*--------------------------------*/

function mejorSemanaBruta(dias, k) {
  if (!Array.isArray(dias) || dias.length === 0 || k <= 0 || k > dias.length) {
    return null
  }

  let mejorTotal = -Infinity
  let mejorDiaInicio = 0

  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0
    for (let j = i; j < i + k; j++) {
      suma += dias[j]
    }
    if (suma > mejorTotal) {
      mejorTotal = suma
      mejorDiaInicio = i
    }
  }

  return { total: mejorTotal, diaInicio: mejorDiaInicio }
}

function mejorSemana(dias, k) {
  if (!Array.isArray(dias) || dias.length === 0 || k <= 0 || k > dias.length) {
    return null
  }

  let sumaActual = 0
  for (let i = 0; i < k; i++) {
    sumaActual += dias[i]
  }

  let mejorTotal = sumaActual
  let mejorDiaInicio = 0

  for (let i = k; i < dias.length; i++) {
    sumaActual += dias[i] - dias[i - k]
    const inicioActual = i - k + 1
    if (sumaActual > mejorTotal) {
      mejorTotal = sumaActual
      mejorDiaInicio = inicioActual
    }
  }

  return { total: mejorTotal, diaInicio: mejorDiaInicio }
}

function parMasCercano(precios, presupuesto) {
  if (!Array.isArray(precios) || precios.length < 2) return null

  const limite = Number(presupuesto)
  if (!Number.isFinite(limite)) return null

  const ordenados = [...precios].sort((a, b) => a - b)
  let izq = 0
  let der = ordenados.length - 1
  let mejorSuma = -Infinity
  let mejorPar = null

  while (izq < der) {
    const suma = ordenados[izq] + ordenados[der]
    if (suma <= limite) {
      if (suma > mejorSuma) {
        mejorSuma = suma
        mejorPar = [ordenados[izq], ordenados[der]]
      }
      izq += 1
    } else {
      der -= 1
    }
  }

  return mejorPar
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  primeraVenta,
  totalVendidoConContador,
  ventaMayorConContador,
  totalPorCiudadConContador,
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comprasPorCliente,
  comboRegaloBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano
}