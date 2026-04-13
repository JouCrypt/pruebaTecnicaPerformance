# Ejercicio 1 — Prueba de Carga: Servicio de Login
## FakeStoreAPI | JMeter

## El escenario de la prueba al menos debe alcanzar los 20 TPS y debe tener las siguientes validaciones:

- El tiempo de respuesta permitido es de máximo 1,5 segundos.
- Tasa de error aceptable, menor al 3% del total de peticiones.

---

## Archivos incluidos

| Archivo               | Descripcion                                              |
|-----------------------|----------------------------------------------------------|
| `login_load_test.jmx` | Plan de prueba JMeter (importar en JMeter)               |
| `users.csv`           | Archivo de datos parametrizados (usuarios y contrasenas) |
| `README.md`           | Este archivo de instrucciones                            |

---

## Requisitos previos

- **Apache JMeter 5.5 instalado
 
- **Java 8 o superior** instalado
- Conexion a internet (para alcanzar `fakestoreapi.com`)

---

## Estructura del Plan de Prueba

```
Test Plan
└── TG - Prueba de Carga Login           (Thread Group)
    ├── CSV - Datos de Usuarios          (CSV Data Set Config)
    ├── HTTP Request Defaults            (Config Element)
    ├── HTTP Header Manager              (Config Element)
    └── POST /auth/login                 (HTTP Sampler)
        ├── Assertion - HTTP 200 OK      (Response Assertion)
        ├── Assertion - Body contiene token (Response Assertion)
        ├── Assertion - Tiempo max 1500ms   (Duration Assertion)
        └── JSON Extractor - token       (Post-Processor)

Listeners:
    ├── Summary Report
    ├── View Results in Table
    ├── Response Time Graph
    ├── Save Errors Only
    └── Aggregate Report
```

---

## Parametros de la prueba

| Parametro             | Valor por defecto | Descripcion                                      |
|-----------------------|-------------------|--------------------------------------------------|
| `NUM_HILOS`           | 50                | Usuarios virtuales concurrentes                  |
| `RAMP`                | 10 seg            | Tiempo para levantar todos los hilos             |
| `DURATCION`           | 60 seg            | Duracion total de la prueba                      |
| `TIEMPO_DE_RESPUESTA` | 1500 ms           | Tiempo de respuesta maximo permitido             |
| `BASE_URL`            | fakestoreapi.com  | Host del servicio                                |
| `ENDPOINT`            | /auth/login       | Ruta del endpoint                                |


---

## Validaciones implementadas

| # | Validacion                        | Criterio                | Tipo de Assertion  |
|---|-----------------------------------|-------------------------|--------------------|
| 1 | Codigo de respuesta HTTP          | Debe ser 200 / 201      | Response Assertion |
| 2 | Cuerpo de respuesta               | Debe contener "token"   | Response Assertion |
| 3 | Tiempo de respuesta maximo        | Menor o igual a 1500 ms | Duration Assertion |


---

## Pasos para ejecutar

### Opcion A — Interfaz grafica de JMeter (recomendado para verificar)

1. Abrir JMeter:
   ```
   Windows: jmeter.bat
   Linux/Mac: ./jmeter.sh
   ```

2. Ir a **File > Open** y seleccionar `login_load_test.jmx`.

3. En el arbol de la izquierda, seleccionar **"CSV - Datos de Usuarios"**.
   - Verificar que el campo **Filename** apunte correctamente a `users.csv`.
   - Si es necesario, escribir la ruta absoluta, por ejemplo:
     ```
     C:\pruebas\users.csv        (Windows)
     /home/usuario/pruebas/users.csv  (Linux/Mac)
     ```

4. Crear la carpeta `results/` en el mismo directorio del `.jmx`:
   ```
   mkdir results
   ```

5. Hacer clic en el boton verde **Run** (▶) o presionar `Ctrl+R`.

6. Observar los resultados en los Listeners del arbol.

### Opcion B — Linea de comandos Bash

```bash
# 1. Ir al directorio 
# 
# 2. Abrir la terminal

# 3. Ejecutar la prueba
./jmeter -n \
  -t /ruta/al/proyecto/login_load_test.jmx \
  -l /ruta/al/proyecto/results/results.jtl \
  -e \
  -o /ruta/al/proyecto/results/html_report

# Parametros:
#   -n          Non-GUI mode
#   -t          Ruta al archivo .jmx
#   -l          Archivo de log de resultados (.jtl)
#   -e          Genera reporte HTML al finalizar
#   -o          Directorio de salida del reporte HTML
```

> El reporte HTML incluye graficos de TPS, tiempos de respuesta,
> tasa de error y percentiles p90/p95/p99.

### Sobrescribir parametros desde línea de comandos

```bash
./jmeter -n \
  -t login_load_test.jmx \
  -l results/results.jtl \
  -JNUM_THREADS=100 \
  -JRAMP_UP=20 \
  -JDURATION=120
```

