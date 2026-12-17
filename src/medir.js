const { generarVentas } = require("./generador")
const {
  primeraVenta,
  totalVendidoConContador,
  ventaMayorConContador,
  totalPorCiudadConContador
} = require("./analitica")

const tamanios = [100, 1000, 10000, 100000]
const tablaResultados = []

for (const n of tamanios) {
  const lote = generarVentas(n)

  const cConstante = { operaciones: 0 }
  if (lote.length > 0) {
    cConstante.operaciones += 1
    primeraVenta(lote)
  }

  const cTotal = { operaciones: 0 }
  totalVendidoConContador(lote, cTotal)

  const cMayor = { operaciones: 0 }
  ventaMayorConContador(lote, cMayor)

  const cCiudad = { operaciones: 0 }
  totalPorCiudadConContador(lote, cCiudad)

  tablaResultados.push({
    n,
    primeraVenta_O1: cConstante.operaciones,
    totalVendido: cTotal.operaciones,
    ventaMayor: cMayor.operaciones,
    totalPorCiudad: cCiudad.operaciones
  })
}

console.table(tablaResultados)


