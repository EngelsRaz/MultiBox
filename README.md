# MultiBox

Finally you can easily create templates for Wikipedia!

MultiBox es un editor visual para crear infoboxes con el aspecto de Wikipedia. Eliges una plantilla, llenas los campos o escribes directamente en la vista previa, y copias el resultado.

![Captura del editor con una caja de ejemplo](docs/captura.png)

## Qué hace

- **Plantillas:** 48 completas (país, ciudad, persona, elección, competición deportiva…) y el resto del catálogo de infoboxes con campos básicos. Se buscan por nombre o por tema.
- **Edición directa:** haz clic en cualquier dato de la vista previa para cambiarlo.
- **Banderas, iconos e imágenes propias.**
- **Ejemplos al azar:** datos inventados para ver cómo queda cada plantilla.
- **Entrada y salida:** importa y copia wikitexto, copia HTML o guarda la caja como imagen PNG.
- **Guardado automático:** lo que editas se queda en tu navegador. No se envía a ningún servidor.
- **Respaldo:** en la pestaña Importar puedes descargar todas tus cajas en un archivo y abrirlo en otro navegador.

## Usarlo

Necesitas [Node.js](https://nodejs.org) 20 o posterior solo para el servidor local:

```sh
npm start
```

Abre <http://localhost:8000>. Si abres `index.html` con doble clic, la página carga pero no aparecen las banderas, porque el navegador no deja leer los archivos de datos.

Es un sitio estático, sin compilación. Para publicarlo en GitHub Pages: **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`. Si usas otra dirección, cambia las etiquetas `og:url` y `og:image` de `index.html`.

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

## Limitaciones

- **Parámetros:** los de las plantillas completas y los de las 37 del catálogo con campos propios (futbolista, músico, álbum, serie de TV, libro…) están cotejados con Wikipedia (diciembre de 2026) y `npm test` los compara con `pruebas/parametros.json`. El resto del catálogo usa campos genéricos sin cotejar: revisa la documentación de la plantilla antes de pegar el wikitexto en un artículo.
- **Juegos Olímpicos en inglés:** el título de esa plantilla se arma con parámetros sin nombre (año, estación y tipo) que hay que agregar a mano.
- **Guardado local:** si borras los datos del navegador, se borran tus cajas. Descarga un respaldo de lo que quieras conservar.

## Licencias

El código tiene licencia [MIT](LICENSE). Las banderas y otros materiales de terceros se detallan en [LICENCIAS-DE-TERCEROS.md](LICENCIAS-DE-TERCEROS.md).
