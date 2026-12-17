# Café Origen — Analítica de Ventas

Proyecto desarrollado en Node.js para explorar, analizar y reportar el historial de ventas de Café Origen.

## Ejecución actual (MiniReto 1)

```bash
node src/explorar.js

# Café Origen — Analítica de Ventas (v0.1)

Motor de analítica en Node.js para explorar el historial de ventas de *Café Origen*, calcular indicadores de negocio, agrupar información por ciudad y producto, generar un ranking de productos por valor y emitir un reporte por consola en pesos colombianos (`es-CO`).

 Preguntas que responde
- ¿Cuál es el total vendido, las unidades vendidas, el ticket promedio y la venta mayor?
- ¿Cuánto se vendió en cada ciudad (normalizando nombres y evitando duplicados)?
- ¿Cuántas unidades se vendieron por producto y cuáles son los 3 productos que más valor generaron?
- ¿Cuál es el resumen de ventas para una fecha específica (incluyendo días sin ventas)?

 Cómo ejecutar
Desde la raíz del proyecto (`cafe-origen-analitica`):

```bash
node src/explorar.js
node src/verificar.js
node src/reporte.js

