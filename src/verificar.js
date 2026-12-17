const { ventas } = require("./datos")
const {
  totalVendido,
  unidadesVendidas,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  topProductosPorValor
} = require("./analitica")

function comparar(nombre, esperado, obtenido) {
  const iguales = esperado === obtenido
  console.log(`${nombre}: ${iguales ? "OK" : "DIFERENTE"} (${obtenido})`)
}

const ordenOriginalIds = ventas.map((v) => v.id).join(",")

comparar("totalVendido vs totalVendidoM", totalVendido(ventas), totalVendidoM(ventas))
comparar("unidadesVendidas vs unidadesVendidasM", unidadesVendidas(ventas), unidadesVendidasM(ventas))
comparar(
  "ventasPorCiudad vs ventasPorCiudadM (Medellín)",
  ventasPorCiudad(ventas, "Medellín"),
  ventasPorCiudadM(ventas, "Medellín")
)

const porCiudad = totalPorCiudad(ventas)
const ciudades = Object.keys(porCiudad)
console.log(
  `totalPorCiudad (4 ciudades sin duplicados): ${ciudades.length === 4 ? "OK" : "DIFERENTE"} ->`,
  porCiudad
)

const top3 = topProductosPorValor(ventas, 3)
console.log(`topProductosPorValor (3 elementos): ${top3.length === 3 ? "OK" : "DIFERENTE"} ->`, top3)

const ordenDespuesIds = ventas.map((v) => v.id).join(",")
console.log(
  `inmutabilidad de ventas: ${ordenOriginalIds === ordenDespuesIds ? "OK" : "DIFERENTE"}`
)