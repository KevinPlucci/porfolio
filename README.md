# Portfolio de Kevin Plucci

**Sitio:** <https://porfolio.pluccikevin7.workers.dev>

Portfolio en una sola página, con el CV para descargar. La portada es una placa de circuito: el título universitario es el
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
| Cambiar los datos o la lista de trabajos | `src/app/datos/perfil.ts` |
| Cambiar el CV | reemplazar `public/kevin-plucci-cv.pdf` |
| Agregar o editar un proyecto principal | `src/app/datos/proyectos.ts` (las pistas de la placa se rutean solas) |
| Conectar un proyecto al procesador (hecho en la carrera) | `utn: true` en `src/app/datos/proyectos.ts` |
| Agregar un trabajo a la lista | `src/app/datos/archivo.ts` |
| Sumar capturas | `public/img/*.webp`, 1280 × 800 (o 480 × 1046 de teléfono) |
| Cambiar la imagen que aparece al compartir el enlace | `public/img/compartir.jpg`, 1200 × 630 |
| Usar otro grosor o ancho en los títulos | `src/fuentes/saira-titulos.woff2` solo trae grosores 600 a 800 y anchos 100 a 125 % |

## Publicar

Está en Cloudflare: <https://porfolio.pluccikevin7.workers.dev>. Cada push a `master` lo actualiza.
Comando de build: `npm run build`. Comando de deploy: `npx wrangler deploy`. La carpeta que se publica está
en `wrangler.jsonc`.
Si un push no se publica, revisar en GitHub que la app de Cloudflare tenga acceso a este repo.
