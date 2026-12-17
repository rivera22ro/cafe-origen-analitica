# Rendimiento del motor — Café Origen (v0.2)

# 1. Funciones del motor (prueba con 10.000 ventas)

Función , Qué hace , Tiempo , Memoria extra , Explicación simple y prueba (10.000 ventas) 
`primeraVenta`  Toma la primera venta  `O(1)`  `O(1)`  Va directo al primer dato (`1` paso), sin importar cuántas ventas haya. 
`valorVenta`  Calcula `cantidad * precio`  `O(1)`  `O(1)`  Hace una multiplicación directa de una venta; no recorre listas. 
`totalVendido`  Suma todo el dinero vendido  `O(n)`  `O(1)`  Recorre las ventas una sola vez (`10.000` pasos) y suma en un total. 
`unidadesVendidas`  Suma todas las unidades  `O(n)`  `O(1)`  Recorre las ventas una vez y acumula las cantidades. 
`ventaMayor`  Busca la venta más alta  `O(n)`  `O(1)`  Revisa las ventas y guarda la mayor (`19.999` pasos contados). 
`ticketPromedio`  Calcula el promedio por venta válida  `O(n)`  `O(1)`  Recorre las ventas con cantidad mayor a `0` y divide entre esas ventas. 
`ventasPorCiudad`  Suma lo vendido en una ciudad  `O(n)`  `O(1)`  Revisa cada venta, normaliza el texto de la ciudad y suma si coincide. 
`totalPorCiudad`  Agrupa totales por ciudad  `O(n)`  `O(n)`  Recorre una vez (`20.000` pasos contados) y guarda un total por ciudad. 
`unidadesPorProducto`  Agrupa unidades por producto  `O(n)`  `O(n)`  Recorre una vez y suma cuántas unidades salieron de cada producto. 
`topProductosPorValor`  Saca los `k` productos con más valor  `O(n)`  `O(n)`  Copia la lista para no dañarla, suma por producto, ordena y toma los top `k`. 
`ventasDelDia`  Filtra y resume un día concreto  `O(n)`  `O(n)`  Filtra las ventas de esa fecha y calcula totales y promedio. 
`clientesRecurrentes`  Busca clientes que compraron más de una vez  `O(n²)`  `O(n)`  Compara ventas entre sí con bucles anidados y revisa repetidos; tarda mucho más al crecer. 
`totalCiudadCadena` Calcula total de ciudad encadenando métodos  `O(n)`  `O(n)`  Recorre la lista en 4 pasos (`map`, `filter`, `map`, `reduce`) creando listas intermedias. 
`totalCiudadUnaPasada`  Calcula total de ciudad en un solo recorrido  `O(n)`  `O(1)`  Hace lo mismo en 1 sola pasada sin crear listas intermedias; usa menos memoria. 


# 2. Proyección a 1.000.000 de ventas

Con base en la prueba de `clientesRecurrentes` en `16.000` ventas (`891.407 ms` ≈ `0,89 s`):
- Al pasar de `16.000` a `1.000.000` de ventas, el tamaño sube `62,5` veces, pero el trabajo cuadrático sube `3.906,25` veces (`62,5²`).
- Tiempo estimado para 1.000.000 de ventas: unos 3.482 segundos casi 58 minutos.
- En cambio, las funciones de un solo recorrido (`O(n)`) crecen de forma pareja y mucho más rápida frente a `clientesRecurrentes`.

# 3. Riesgos (de mayor a menor)

1. `clientesRecurrentes` riesgo alto: al crecer los datos, el tiempo se dispara muy rápido y puede dejar el reporte pegado.
2. Funciones que crean listas o copias intermedias riesgo medio: consumen más memoria si hay muchos registros.
3. Funciones que recorren una vez y solo guardan un número (riesgo bajo): crecen de forma controlada y gastan poca memoria.
4. `primeraVenta` y `valorVenta` riesgo muy bajo: siempre tardan lo mismo sin importar el tamaño.

4. Plan de optimización (sin cambiar el código todavía)

clientesRecurrentes  la de mayor riesgo:
- ¿Qué se repite? Por cada venta se vuelven a revisar las demás y, además, se vuelve a buscar dentro de la lista de clientes recurrentes ya encontrados.
- ¿Qué guardar para no repetir? Llevar un registro o diccionario de cuántas veces aparece cada cliente en un solo recorrido y pasarlo a recurrentes solo cuando llegue a 2 apariciones. Así no hay que comparar todo contra todo ni buscar repetidos una y otra vez.



## Mediciones y comparación v0.1 vs v1.0

| Escenario / Volumen | Reporte v0.1 | Reporte v1.0 | Tiempo v1.0 | ¿Qué cambió? |
| Datos reales (Día 1) | Base inicial | Optimizado | 0.49 ms | Responde al instante con todas las secciones 
| `10.000` ventas | 431.033 ms | Optimizado | 16.52 ms | Ya no repite comparaciones innecesarias 
| `100.000` ventas | 55.466 s | Optimizado | 96.78 ms | Corre en menos de un segundo 

# Cómo se mejoró el rendimiento en v1.0
- Clientes recurrentes y conteos: en vez de revisar una y otra vez toda la lista por cada cliente o producto, se guarda lo ya visto o contado para consultarlo directo y de una sola pasada.
- Combos de regalo y primer cliente único: se revisa la información en uno o dos recorridos ordenados, en vez de cruzar todos los elementos entre sí.
- Mejor semana de ventas: en vez de sumar los 7 días desde cero cada vez que se avanza un día, se aprovecha la suma anterior sumando el día nuevo que entra y restando el día viejo que sale.
- Presupuesto cercano: primero se ordenan los precios de menor a mayor y luego se van acercando dos marcas desde los extremos para hallar la mejor pareja sin pasarse del presupuesto.
