# Bitácora — Café Origen Analítica

# MiniReto 1: Diccionario de datos y casos borde

# Diccionario de datos
- id(`number`): identificador numérico único de cada transacción en la muestra.
- echa (`string`): fecha del registro en formato ISO (`YYYY-MM-DD`).
- cliente (`string`): código identificador del comprador (ej. `"C01"`).
- producto (`string`): nombre y presentación del café o accesorio vendido.
- ciudad(`string`): ciudad donde se registra la venta.
- cantidad (`number`): número de unidades involucradas en el registro.
- gitprecio (`number`): precio unitario en pesos colombianos (COP).

# Casos borde detectados
1. Inconsistencia de capitalización en `ciudad` (registro 5):** aparece `"medellín"` en minúscula mientras los demás registros usan `"Medellín"`.
   - Decisión: conservar el valor tal cual en `datos.js`, pero normalizar texto (`trim().toLowerCase()`) al filtrar o agrupar por ciudad en los cálculos analíticos.
2. Venta con `cantidad: 0` (registro 8): `id: 8` (`"Origen Huila 500 g"`, `"Cali"`, `cantidad: 0`, `precio: 42000`).
   - Decisión: mantener el registro en el arreglo original, pero considerarlo como venta no válida/sin unidades al calcular indicadores como el ticket promedio (para evitar distorsiones o división por cero).
3. Clientes y productos recurrentes con distinto precio según ítem: por ejemplo, `"C01"` compra en distintas fechas y `"Prensa francesa"` (`95000`) tiene un precio unitario distinto al de los cafés (`26000`, `42000`, `45000`) o al `"Molino manual"` (`120000`).
   - Decisión: calcular el valor de cada registro siempre como `cantidad * precio` y agrupar por nombre normalizado de producto o cliente según corresponda.

  # MiniReto 2

- Pseudocódigo (`for...of`):
  - `valorVenta`: `cantidad * precio`.
  - `totalVendido` / `unidadesVendidas`: acumular valor o cantidad en `0` recorriendo `ventas`.
  - `ventaMayor`: `null` si está vacío; si no, guardar el registro con mayor `valorVenta`.
  - `ticketPromedio`: sumar valor y contar `cantidad > 0`; devolver `0` si no hay válidas o `total / válidas`.
  - `ventasPorCiudad`: normalizar (`trim().toLowerCase()`) y sumar `valorVenta` donde coincida la ciudad.
- Arreglo vacío (`[]`): `0` en totales, unidades, ticket promedio y ciudad; `null` en `ventaMayor`.
- Traza 1 — `ventasPorCiudad(ventas, "Medellín")` (ids 1–3):
  - id 1 (`"Medellín"`, `84000`): sí → `84000` | id 2 (`"Bogotá"`, `26000`): no → `84000` | id 3 (`"Cali"`, `95000`): no → `84000`.
- Traza 2 — `ticketPromedio` (ids 1–3):
  - id 1 (`cant: 2`, `84000`): vál `1`, tot `84000` | id 2 (`cant: 1`, `26000`): vál `2`, tot `110000` | id 3 (`cant: 1`, `95000`): vál `3`, tot `205000`.

# MiniReto 3

- totalVendidoM / unidadesVendidasM: recorre `ventas`, transforma cada ítem a su monto o cantidad (`map`) y acumula en `0` (`reduce`); no filtra ni agrupa.
- ventasPorCiudadM: recorre `ventas`, filtra por ciudad normalizada (`filter`), transforma a valor de venta (`map`) y acumula en `0` (`reduce`); no agrupa en diccionario.
- totalPorCiudad: recorre `ventas`, normaliza el nombre de ciudad, transforma/suma el valor de venta y agrupa acumulando en un objeto diccionario (`reduce`).
- unidadesPorProducto: recorre `ventas`, toma el producto, suma cantidades y agrupa acumulando por producto en un objeto (`reduce`).
- topProductosPorValor: copia `ventas` sin mutar el original, acumula valor por producto, convierte con `Object.entries`, ordena de mayor a menor (`sort`) y recorta los primeros `k` (`slice`).


# MiniReto 4: Depuración v0.1

# Error 1: "Bogotá aparecía dos veces"
- Síntoma: al agrupar o consultar por ciudad, `"Bogotá"` figuraba duplicada.
- Entrada que lo produce: registros con espacios sobrantes o distinta capitalización (por ejemplo `"Bogotá"` y `"Bogotá "` o `"medellín"` y `"Medellín"`).
- Hipótesis: las cadenas no se normalizan antes de usarlas como clave o filtro.
- Prueba realizada: se evaluaron cadenas con espacios al final y mayúsculas/minúsculas mixtas en `totalPorCiudad` y `ventasPorCiudad`.
- Causa: usar `venta.ciudad` directamente sin `trim()` ni unificación de mayúsculas/minúsculas.
- Corrección: normalizar con `trim()` y estandarizar el formato de ciudad antes de agrupar o comparar.

# Error 2: "El ticket promedio daba NaN cuando filtraba un día sin ventas"
- Síntoma: al filtrar una fecha sin registros (ej. `"2026-09-10"`), el ticket promedio devolvía `NaN`.
- Entrada que lo produce: un arreglo filtrado vacío (`[]`) pasado a `ticketPromedio`.
- Hipótesis: se divide el total acumulado (`0`) entre la cantidad de registros/ventas válidas (`0`).
- Prueba realizada: ejecutar `ticketPromedio(ventasDelDia(ventas, "2026-09-10").registros)`.
- Causa: división por cero (`0 / 0`) al no validar previamente cuando `ventasValidas === 0`.
- Corrección: retornar `0` cuando el arreglo está vacío o cuando `ventasValidas === 0`.



## MiniReto 5

- Predicción previa (si `n` se multiplica por 10):** `primeraVenta` se mantiene en `1` operación (`O(1)`); las funciones lineales (`totalVendido`, `ventaMayor`, `totalPorCiudad`) multiplican sus operaciones aproximadamente por `10` (`O(n)`).
- Clasificación Big O:
  - `primeraVenta`: `O(1)` — accede directamente al índice `0` sin recorrer el arreglo.
  - `totalVendido`: `O(n)` — hace una pasada lineal por los `n` registros.
  - `ventaMayor`: `O(n)` — recorre los elementos comparando el valor máximo.
  - `totalPorCiudad`: `O(n)` — recorre una vez cada venta y acumula en un diccionario por ciudad.
