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


## MiniReto 6

- Traza de 5 ventas: supongamos clientes `["C01", "C02", "C01", "C03", "C02"]`:
  - `i = 0` (`"C01"`): compara con `j = 1, 2, 3, 4` (4 comparaciones; coincide en `j = 2` → agrega `"C01"`).
  - `i = 1` (`"C02"`): compara con `j = 2, 3, 4` (3 comparaciones; coincide en `j = 4` → agrega `"C02"`).
  - `i = 2` (`"C01"`): compara con `j = 3, 4` (2 comparaciones).
  - `i = 3` (`"C03"`): compara con `j = 4` (1 comparación).
  - Total de pares `(i, j)` evaluados = `4 + 3 + 2 + 1 = 10`.
  - Generalización para `n` ventas:** el bucle externo e interno evalúan `n * (n - 1) / 2` pares (`O(n²)`), más las búsquedas de `recurrentes.includes(...)`.
- Medición de tiempos (`console.time` / `console.timeEnd`):
  | `n` | Tiempo medido |
  | :--- | :--- |
  | `1.000` | (6.757ms) |
  | `2.000` | (13.881ms) |
  | `4.000` | (55.155ms) |
  | `8.000` | (271.847ms) |
  | `16.000` | (891.407ms) |
- Al duplicar `n`: el tiempo crece aproximadamente 4 veces (`2² = 4`), comportamiento característico de la complejidad cuadrática `O(n²)`.
- Estimación para `100.000` y `1.000.000`: tomando como base tu medición en `n = 16.000` (y aplicando el factor `(n_objetivo / 16000)²`): para `100.000` el factor es `(100000 / 16000)² ≈ 39.06x` el tiempo de `16.000`; para `1.000.000` el factor es `(1000000 / 16000)² = 3.906.25x` el tiempo de `16.000`. (Si `100.000` supera los 2 minutos según tu cálculo, no lo ejecutes y deja la estimación).
- Costo oculto de `recurrentes.includes(...)`: cada vez que encuentra una coincidencia, `includes` recorre desde el inicio el arreglo `recurrentes`, sumando trabajo extra dentro del ciclo anidado (en el peor caso `O(n)` adicional por coincidencia).
- Conclusión: cuando el historial de ventas es pequeño el reporte responde rápido, pero a medida que el negocio acumula miles o cientos de miles de ventas, revisar cada compra contra todas las demás hace que el trabajo se dispare mucho más rápido que la cantidad de ventas y el reporte se vuelva lento.


## MiniReto 7

- Comparación en `10.000` ventas: `totalCiudadCadena` y `totalCiudadUnaPasada` devuelven exactamente el mismo total.
- Recorridos y arreglos intermedios:
  - `totalCiudadCadena`: hace 4 pasadas (`map`, `filter`, `map`, `reduce`) y crea arreglos intermedios en los primeros tres pasos. Tiempo: `O(n)`. Espacio adicional: `O(n)` (por los arreglos intermedios).
  - `totalCiudadUnaPasada`: hace 1 solo recorrido (`for-of`) y crea 0 arreglos intermedios. Tiempo: `O(n)`. Espacio adicional: `O(1)`.
- Por qué `O(4n)` se simplifica a `O(n)`: en notación Big O se eliminan los factores constantes (`4`) porque al crecer `n` el crecimiento sigue siendo proporcional a `n`.
- Complejidad espacial del motor:
  - Memoria constante `O(1)` (sin contar la entrada `ventas`): `primeraVenta`, `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `totalCiudadUnaPasada`.
  - Memoria proporcional a los datos `O(n)` (en el peor caso): `totalPorCiudad` y `unidadesPorProducto` (crecen según cantidad de ciudades o productos distintos), `topProductosPorValor` (copia y arreglos auxiliares), `clientesRecurrentes` (arreglo `recurrentes`) y `totalCiudadCadena` (arreglos intermedios).
- Decisión para el motor: dejar `totalCiudadUnaPasada` (o `ventasPorCiudad` con ciclo único) porque mantiene `O(n)` en tiempo pero ahorra memoria extra (`O(1)` frente a `O(n)`) en servidores con memoria limitada.


# MiniReto 8

  "¿Queda claro por qué `totalCiudadUnaPasada` conviene frente a `totalCiudadCadena` en memoria?".
   ambas tienen complejidad temporal `O(n)`, pero `totalCiudadUnaPasada` evita crear arreglos intermedios `O(1)` de memoria extra frente a `O(n)`



   # MiniReto 9

-   Método de resolución (6 fases):
  1. Entender: entrada `ventas` (arreglo de objetos con `cliente`); salida arreglo de clientes que compraron más de una vez; restricción: responder rápido (`< 1 s` con `100.000` ventas) sin depender del orden.
  2. Ejemplos y casos borde: arreglo vacío `[]` → `[]`; sin repetidos → `[]`; datos del Día 1 → `C01`, `C02`, `C03`.
  3. Fuerza bruta y complejidad: `clientesRecurrentes` con bucles anidados e `includes` → tiempo `O(n²)` y espacio `O(n)`.
  4. Idea de optimización: usar `Set` o `Map` con búsquedas/inserciones en tiempo promedio constante `O(1)` en una sola pasada lineal `O(n)`.
  5. Implementar y probar: se implementaron `clientesRecurrentesSet` y `comprasPorCliente` y se validó que coinciden ordenados en la muestra del Día 1 y en `5.000` ventas.
  6. Tiempo vs. memoria: el tiempo baja de `O(n²)` a `O(n)` (`< 1 s` en `100.000` ventas), a cambio de guardar clientes únicos/conteos en `Set` o `Map` (memoria adicional `O(k)`, donde `k` es la cantidad de clientes distintos, acotada en el peor caso por `O(n)`).
-   Tiempos (`1.000`, `10.000`, `100.000`):

    n	      Original (O(n²))	  Set (O(n))	      Map (O(n))

    1.000	    2.674 ms	        0.154 ms	         0.079 ms
    10.000	    431.033 ms	        1.992 ms	         0.816 ms
    100.000	    55.466 s	        15.77 ms	         17.335 ms


# MiniReto 10

- `comboRegalo`: la fuerza bruta revisa todos los pares (`O(n²)`). Con `Map` recorre el catálogo una vez (`O(n)` en tiempo y `O(n)` en espacio extra): calcula `complemento = valor - item.precio`, revisa en `O(1)` si ya vio ese precio y guarda el actual si no estaba. Para `87000` devuelve `Origen Huila 500 g` (`42000`) y `Origen Sierra 500 g` (`45000`); si no hay pareja exacta, devuelve `null`.
- `productoEstrellaPorCiudad`: agrupa frecuencias por ciudad y producto usando `Map` (`O(n)`). Regla de desempate: en caso de empate en cantidad de apariciones, gana el producto que apareció primero con ese conteo (`apariciones > maxApariciones`).
- `primerClienteUnico`: primer recorrido con `Map` para contar compras por cliente y segundo recorrido sobre `ventas` para devolver el primero cuya frecuencia sea `1` (`"C04"` con los datos del Día 1), o `null` si está vacío o no hay clientes únicos (`O(n)` en tiempo).
