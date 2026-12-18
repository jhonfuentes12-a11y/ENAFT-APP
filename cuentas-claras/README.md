# Cuentas Claras

App para iPhone que registra cada pago, compra e ingreso y te ayuda a controlar tus finanzas personales.
Es independiente: no necesita cuentas, servidores ni librerías externas, y funciona sin internet.

## Qué hace
- **Botón +**: registras un pago en segundos. La categoría se sugiere sola según el comercio (Uber → Transporte, Walmart → Supermercado…) y la app aprende de tus correcciones.
- **Registro automático con Apple Pay**: con una automatización de la app Atajos, cada pago con el iPhone queda anotado (ver abajo).
- **Inicio**:
  - lo gastado en el mes y cuánto te queda;
  - cuánto puedes gastar por día después de los pagos fijos pendientes;
  - la proyección a fin de mes y la comparación con el mes anterior;
  - gráficos por categoría y por día;
  - consejos automáticos (límites, gastos hormiga, categoría dominante, ahorro).
- **Movimientos**: búsqueda, filtros (gastos, ingresos, por revisar), y edición o eliminación tocando un pago.
- **Presupuesto**:
  - un límite mensual total y límites por categoría, con avisos al 80% y al 100%;
  - **pagos fijos** (renta, servicios, suscripciones) que se registran solos cada mes en su día.
- **Ajustes**: moneda, importación, exportación a Excel/Numbers (CSV), respaldo y restauración.

## Instalar en tu iPhone
1. Publica la carpeta `cuentas-claras` en un hosting estático gratuito (Vercel, Netlify o GitHub Pages).
   En Vercel: **Add New Project** → elige este repositorio → en **Root Directory** escribe `cuentas-claras` → **Deploy**.
2. Abre la URL en **Safari** en tu iPhone.
3. Toca **Compartir** → **Agregar a pantalla de inicio** → **Agregar**.

## Registro automático con Apple Pay (iOS 17+)
1. **Atajos → Automatización → +** y elige **Transacción**. Selecciona tus tarjetas y marca **Ejecutar inmediatamente**.
2. Crea un atajo en blanco con la acción **Añadir a archivo de texto**. Escribe este texto usando las variables de la transacción:
   `Fecha actual | Importe | Comercio | Tarjeta`
   Archivo: `CuentasClaras.txt` en la carpeta **Atajos** de iCloud Drive, con **Crear nueva línea** activado.
3. En la app ve a **Ajustes → Importar pagos** y elige ese archivo. Puedes importarlo cuantas veces quieras: no se duplica nada.

Los pagos importados quedan marcados **REVISAR** hasta que confirmes su categoría.
Los pagos en efectivo o con tarjeta física no pasan por Atajos: regístralos con el botón **+**.

## Privacidad
Tus datos se guardan solo en tu iPhone (almacenamiento local de la app). Haz un respaldo de vez en cuando desde **Ajustes**.

## Archivos
```
cuentas-claras/
├── index.html      ← la app completa
├── manifest.json   ← nombre, ícono y colores al instalarla
├── sw.js           ← permite usarla sin internet
├── icon-*.png      ← íconos
└── vercel.json     ← configuración para Vercel
```
