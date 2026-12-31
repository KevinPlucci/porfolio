# Portfolio de Kevin Plucci

Portfolio y CV en una sola página. La portada es una placa de circuito: el título universitario es el
procesador, cada chip es un proyecto y cada pista, una tecnología que usa.

**Stack:** Angular 22 (standalone, signals, OnPush, sin zone.js), TypeScript, SCSS y Vitest. No usa backend.

## Empezar

```bash
npm install
npm start                      # http://localhost:4200
npm test -- --watch=false      # pruebas
npm run build                  # dist/portfolio/browser
```

## Qué tocar para actualizarlo

| Quiero | Archivo |
|---|---|
| Cambiar el CV: experiencia, formación, habilidades | `src/app/datos/perfil.ts` |
| Agregar o editar un proyecto principal | `src/app/datos/proyectos.ts` (las pistas de la placa se rutean solas) |
| Conectar un proyecto al procesador (hecho en la carrera) | `utn: true` en `src/app/datos/proyectos.ts` |
| Agregar un trabajo a la lista | `src/app/datos/archivo.ts` |
| Sumar capturas | `public/img/*.webp`, 1280 × 800 (o 480 × 1046 de teléfono) |
| Ofrecer un PDF propio | dejarlo en `public/` y poner su nombre en `cvPdf` |

Las secciones del CV sin datos no se muestran. Sin `cvPdf`, el botón «Guardar en PDF» imprime solo el CV, en A4.

## Publicar

Es un sitio estático: sirve Cloudflare Pages, Vercel o Firebase Hosting.
Comando de build: `npm run build`. Carpeta de salida: `dist/portfolio/browser`.
