const { ventas } = require("./datos")
const { generarVentas } = require("./generador")
const { catalogo } = require("./catalogo")
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  topProductosPorValor,
  clientesRecurrentesSet,
  productoEstrellaPorCiudad,
  comboRegalo,
  primerClienteUnico,
  mejorSemana
} = require("./analitica")

function ejecutarReporte(cantidadVentas) {
  const inicioTotal = performance.now()
  const listaVentas = cantidadVentas ? generarVentas(cantidadVentas) : ventas
  const origenDatos = cantidadVentas ? `Generadas (${cantidadVentas})` : "Datos reales (Día 1)"

  const ventasDiariasSeptiembre = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
  ]

  const total = totalVendido(listaVentas)
  const unidades = unidadesVendidas(listaVentas)
  const mayor = ventaMayor(listaVentas)
  const promedio = ticketPromedio(listaVentas)
  const porCiudad = totalPorCiudad(listaVentas)
  const topProductos = topProductosPorValor(listaVentas, 3)
  const recurrentes = clientesRecurrentesSet(listaVentas)
  const estrellaCiudad = productoEstrellaPorCiudad(listaVentas)
  const combo87k = comboRegalo(catalogo, 87000)
  const clienteCupon = primerClienteUnico(listaVentas)
  const rachaSeptiembre = mejorSemana(ventasDiariasSeptiembre, 7)

  const finTotal = performance.now()
  const duracionMs = (finTotal - inicioTotal).toFixed(2)

  console.log("=== REPORTE CAFÉ ORIGEN v1.0 ===")
  console.log("Origen de datos:", origenDatos)
  console.log("Total vendido:", total)
  console.log("Unidades vendidas:", unidades)
  console.log("Venta mayor:", mayor)
  console.log("Ticket promedio:", promedio)
  console.log("Total por ciudad:", porCiudad)
  console.log("Top 3 productos por valor:", topProductos)
  console.log("Clientes recurrentes:", recurrentes)
  console.log("Producto estrella por ciudad:", estrellaCiudad)
  console.log("Combo de regalo ($87.000):", combo87k)
  console.log("Cliente para cupón (único):", clienteCupon)
  console.log("Mejor semana (7 días):", rachaSeptiembre)
  console.log(`Tiempo total del reporte: ${duracionMs} ms`)
}

const argCantidad = process.argv[2] ? Number(process.argv[2]) : null
ejecutarReporte(argCantidad)


