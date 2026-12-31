# Cómo colaborar

¿Encontraste un error o falta una plantilla? [Abre un reporte](https://github.com/EngelsRaz/MultiBox/issues) y di qué plantilla usabas y qué esperabas ver.

Si quieres cambiar el código, aquí está lo necesario.

## Abrirlo en tu computadora

Necesitas [Node.js](https://nodejs.org) 20 o posterior solo para el servidor local:

```sh
npm start
```

Abre <http://localhost:8000>. Si abres `index.html` con doble clic, la página carga pero no aparecen las banderas, porque el navegador no deja leer los archivos de datos.

Es un sitio estático, sin compilación. GitHub Pages publica la rama `main` en <https://engelsraz.github.io/MultiBox/>, así que cada cambio que llega ahí se ve en la página unos minutos después. Si publicas tu propia copia en otra dirección, cambia las etiquetas `og:url` y `og:image` de `index.html`.

## Pruebas

```sh
npm install
npx playwright install chromium
npm test
```

## Cómo está organizado

| Archivo | Contenido |
|---|---|
| `index.html`, `css/estilos.css` | Página y estilos |
| `js/estado.js`, `js/guardado.js` | Estado, deshacer, guardado automático y respaldo |
| `js/caja.js`, `js/formulario.js` | Dibujo de la caja, wikitexto y formulario |
| `js/edicion-directa.js`, `js/insertar.js`, `js/imagen.js` | Edición en la vista previa, banderas e iconos, exportación a PNG |
| `js/catalogo.js`, `js/catalogo-datos.js` | Elección de plantilla y catálogo |
| `js/avanzadas.js` | Motor de las plantillas completas |
| `js/avanzadas-datos.js`, `js/eventos-datos.js`, `js/fichas-es-datos.js` | Campos de las plantillas completas |
| `js/nombres-anteriores.js` | Parámetros que cambiaron de nombre |
| `js/plantillas.js`, `js/batallas.js` | Plantillas básicas, Gran Premio de motociclismo y conflictos militares |
| `js/ejemplos.js`, `js/avanzadas-ejemplos.js` | Datos inventados |
| `datos/` | Banderas |
| `img/` | Icono, ejemplos de la página e imagen que aparece al compartir el enlace |
| `pruebas/` | Servidor local y pruebas |

Los archivos de `js/` se cargan en el orden de `index.html` y comparten variables, así que ese orden importa.

### Agregar una plantilla completa

1. Define sus campos en uno de los archivos `*-datos.js`. La sintaxis está explicada al inicio de `js/avanzadas-datos.js`.
2. Agrega un ejemplo con la misma clave en `js/avanzadas-ejemplos.js`.
3. Ponla en un tema de `TEMAS`, en `js/catalogo.js`.
4. Si es de Wikipedia en inglés, agrega sus parámetros válidos a `pruebas/parametros.json`.
5. Corre `npm test`: revisa los pasos anteriores y que el wikitexto se conserve al importarlo.
