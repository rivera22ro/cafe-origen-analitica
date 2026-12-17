const { ventas } = require("./datos")
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia
} = require("./analitica")

function formatoCOP(valor) {
  return `$${Number(valor).toLocaleString("es-CO")}`
}
function imprimirResumenDia(resumen) {
  if (resumen.registros.length === 0) {
    console.log(`  Fecha ${resumen.fecha}: Sin ventas registradas (${formatoCOP(0)})`)
    return
  }
  console.log(
    `  Fecha ${resumen.fecha}: ${resumen.registros.length} registro(s) | ` +
    `Unidades: ${resumen.unidades} | Total: ${formatoCOP(resumen.total)} | ` +
    `Ticket promedio: ${formatoCOP(Math.round(resumen.ticketPromedio))}`
  )
}
const mayor = ventaMayor(ventas)
console.log("=== REPORTE CAFÉ ORIGEN v0.1 ===")
console.log("")

console.log("1. RESUMEN GENERAL")
console.log(`  Total vendido:    ${formatoCOP(totalVendido(ventas))}`)
console.log(`  Unidades vendidas: ${unidadesVendidas(ventas)}`)
console.log(`  Ticket promedio:  ${formatoCOP(Math.round(ticketPromedio(ventas)))}`)
if (mayor) {
  console.log(
    `  Venta mayor:      ${mayor.producto} (${mayor.ciudad}) - ${formatoCOP(mayor.cantidad * mayor.precio)}`
  )
}
console.log("")

console.log("2. VENTAS POR CIUDAD")
const porCiudad = totalPorCiudad(ventas)
for (const [ciudad, monto] of Object.entries(porCiudad)) {
  console.log(`  ${ciudad.padEnd(12)} ${formatoCOP(monto)}`)
}
console.log("")

console.log("3. UNIDADES POR PRODUCTO")
const porProducto = unidadesPorProducto(ventas)
for (const [producto, unidades] of Object.entries(porProducto)) {
  console.log(`  ${producto.padEnd(22)} ${unidades} und.`)
}
console.log("")

console.log("4. TOP 3 DE PRODUCTOS POR VALOR")
const top3 = topProductosPorValor(ventas, 3)
top3.forEach((item, index) => {
  console.log(`  ${index + 1}. ${item.producto.padEnd(22)} ${formatoCOP(item.valorTotal)}`)
})
console.log("")

console.log("CONSULTA POR DÍA")
imprimirResumenDia(ventasDelDia(ventas, "2026-09-01"))
imprimirResumenDia(ventasDelDia(ventas, "2026-09-10"))