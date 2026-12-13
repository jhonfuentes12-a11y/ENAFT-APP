# ENAFT – Asistente ejecutivo (PWA para iPhone / iPad)

**E**ventos · **N**etwork · **A**sistente IA · **F**inanzas · **T**areas

## Qué hace
- **Inicio:** resumen del día con tus eventos de hoy, tareas urgentes, el neto del mes y un aviso cuando se acerca la fecha límite de los documentos fiscales.
- **Eventos:** calendario por semana. Agrega, edita y borra eventos.
- **Network:** contactos con búsqueda y filtros. Toca 📞 o ✉️ para llamar o escribir.
- **Asistente IA:** chat con Claude, que conoce tu agenda, tareas y finanzas de la app.
- **Finanzas:** ingresos, gastos, ahorros y donaciones por mes, presupuestos con límite editable y una lista de documentos fiscales.
- **Tareas:** prioridades, fechas límite y tareas vencidas marcadas en rojo.
- **Ajustes** (toca tus iniciales arriba a la derecha): tu nombre, tus iniciales, el código de acceso, y respaldar o restaurar tus datos.

Tus datos se guardan **en el dispositivo** y siguen ahí al cerrar la app. La app funciona **sin internet**, salvo el Asistente IA.

## Publicar en Vercel
1. Ve a **vercel.com** → **Add New Project** → elige el repositorio `enaft-app` → **Deploy**.
2. Para que funcione el **Asistente IA**, en Vercel abre **Settings → Environment Variables** y agrega:
   - `ANTHROPIC_API_KEY` = tu clave de API de Claude (créala en **console.anthropic.com → API Keys**).
   - *(Recomendado)* `ENAFT_ACCESS_CODE` = un código que tú inventes. Así nadie más puede usar tu clave aunque tenga tu URL. Escribe el mismo código en **Ajustes** dentro de la app.
3. Vuelve a desplegar (**Deployments → ⋯ → Redeploy**) para que tome las variables.

> Tu clave **nunca** va en el navegador: la usa solo el servidor (`api/chat.js`).

## Instalar en el iPhone / iPad
1. Abre tu URL de Vercel en **Safari**.
2. Toca **Compartir** → **Agregar a pantalla de inicio** → **Agregar**.

## Archivos
```
index.html            ← la app completa (React)
api/chat.js           ← función de servidor que habla con Claude
sw.js                 ← modo sin conexión
manifest.json         ← configuración de la PWA
icon-*.png, apple-touch-icon.png
package.json          ← dependencia del SDK de Anthropic (Vercel la instala sola)
vercel.json           ← rutas
```

Si cambias `index.html`, sube el número de `VERSION` en `sw.js` para que los teléfonos descarguen la versión nueva.
