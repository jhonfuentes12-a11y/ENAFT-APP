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

## Notas importantes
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
