const PRODUCTOS_FIJOS = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Molino manual", precio: 120000 }
]
const CIUDADES_FIJAS = ["Medellín", "Bogotá", "Cali", "Pereira"]

function enteroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generarVentas(n) {
  const totalRegistros = Math.max(0, Number(n) || 0)
  const maxClientes = Math.max(1, Math.floor(totalRegistros / 3))
  const resultado = []

  for (let i = 0; i < totalRegistros; i++) {
    const item = PRODUCTOS_FIJOS[enteroAleatorio(0, PRODUCTOS_FIJOS.length - 1)]
    const ciudad = CIUDADES_FIJAS[enteroAleatorio(0, CIUDADES_FIJAS.length - 1)]
    const clienteNum = enteroAleatorio(1, maxClientes)
    const cliente = `C${String(clienteNum).padStart(2, "0")}`
    const cantidad = enteroAleatorio(1, 5)
    const dia = String((i % 28) + 1).padStart(2, "0")

    resultado.push({
      id: i + 1,
      fecha: `2026-09-${dia}`,
      cliente,
      producto: item.producto,
      ciudad,
      cantidad,
      precio: item.precio
    })
  }

  return resultado
}

module.exports = { generarVentas }