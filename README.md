# Fixy

Aplicación web React para reportar y dar seguimiento a fallas del campus. Está diseñada primero para celular y se adapta a pantallas grandes.

## Desarrollo

```bash
npm install
npm run dev
```

## Supabase

Crea un archivo `.env.local` a partir de `.env.example` y define `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. No uses una clave `service_role` en el navegador. El cliente ya está preparado; falta conectar las pantallas cuando se definan el esquema de reportes, la autenticación y el bucket de imágenes.

## Vercel

Importa el repositorio en Vercel y configura las mismas variables de entorno. Vercel detecta Vite automáticamente. `vercel.json` envía las rutas de la aplicación a `index.html`.
