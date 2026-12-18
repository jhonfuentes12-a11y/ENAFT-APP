# ENAFT – Guía de Instalación en iPhone / iPad

## Paso 1 — Crear cuenta en GitHub (gratis)
1. Ve a **github.com** y crea una cuenta (si no tienes)
2. Haz clic en **"New repository"**
3. Nómbralo: `enaft-app`
4. Márcalo como **Public**
5. Haz clic en **"Create repository"**

## Paso 2 — Subir los archivos
1. En tu repositorio, haz clic en **"uploading an existing file"**
2. Arrastra estos 3 archivos:
   - `index.html`
   - `manifest.json`
   - `vercel.json`
3. Haz clic en **"Commit changes"**

## Paso 3 — Publicar en Vercel (gratis)
1. Ve a **vercel.com**
2. Haz clic en **"Sign up with GitHub"**
3. Haz clic en **"Add New Project"**
4. Selecciona tu repositorio `enaft-app`
5. Haz clic en **"Deploy"**
6. En ~1 minuto tendrás una URL tipo: `https://enaft-app.vercel.app`

## Paso 4 — Instalar en tu iPhone/iPad
1. Abre **Safari** en tu iPhone o iPad
2. Ve a tu URL de Vercel
3. Toca el ícono de **compartir** (cuadrado con flecha hacia arriba)
4. Desplázate y toca **"Agregar a pantalla de inicio"**
5. Ponle nombre **"ENAFT"** y toca **"Agregar"**

¡Listo! Aparecerá como app con ícono propio en tu pantalla de inicio.

## Finanzas: registra cada pago

La pestaña **Finanzas** guarda en tu iPhone cada pago, compra e ingreso:

- **+ PAGO** (botón dorado, visible en toda la app): registra un gasto en segundos. La categoría se sugiere sola según el comercio, y la app aprende de tus correcciones.
- **Resumen**: lo gastado en el mes, cuánto te queda del presupuesto (y por día), la proyección a fin de mes, la comparación con el mes anterior, el gasto por categoría y por día, y consejos automáticos.
- **Movimientos**: búsqueda, filtros y edición o eliminación tocando cualquier pago.
- **Presupuesto**: un límite mensual total y límites por categoría, con avisos al llegar al 80% y al 100%.
- **Ajustes**: moneda, exportación a Excel/Numbers (CSV), respaldo y restauración.

### Registro automático con Apple Pay (iOS 17+)
1. **Atajos → Automatización → + → Transacción**: elige tus tarjetas y marca *Ejecutar inmediatamente*.
2. Añade la acción **Añadir a archivo de texto** con el texto `Fecha actual | Importe | Comercio | Tarjeta`
   (son variables de la *Transacción*). Archivo: `Atajos/ENAFT-pagos.txt`, con *Nueva línea* activado.
3. En ENAFT ve a **Finanzas → Ajustes → Importar pagos** y elige ese archivo. Los pagos que ya importaste no se duplican.

Si usas la app desde Safari, el Atajo también puede abrir
`https://TU-APP.vercel.app/?monto=[Importe]&comercio=[Comercio]&tarjeta=[Tarjeta]`.

## Notas importantes
- Tus datos financieros se guardan solo en tu iPhone (no en un servidor). Haz un respaldo de vez en cuando desde Ajustes
- La app funciona completamente offline (excepto el Asistente IA que requiere internet)
- El Asistente IA usa la API de Claude de Anthropic
- No requiere App Store ni Apple Developer Account
- Se actualiza automáticamente cuando hagas cambios en Vercel

## Archivos del proyecto
```
enaft-app/
├── index.html      ← La app completa
├── manifest.json   ← Configuración PWA (ícono, nombre, colores)
└── vercel.json     ← Configuración de rutas para Vercel
```
