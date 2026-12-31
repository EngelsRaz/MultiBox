// Servidor local mínimo. Uso: npm start  →  http://localhost:8000
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, join, normalize, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const TIPOS = {'.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json', '.png':'image/png', '.svg':'image/svg+xml'};

export function servir(puerto){
  const servidor = createServer(async (req, res) => {
    try{
      const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      const archivo = normalize(join(RAIZ, ruta.endsWith('/') ? ruta+'index.html' : ruta));
      if(!archivo.startsWith(RAIZ.endsWith(sep) ? RAIZ : RAIZ+sep)) throw new Error('fuera de la carpeta');
      const datos = await readFile(archivo);
      res.writeHead(200, {'content-type':TIPOS[extname(archivo)] || 'application/octet-stream', 'cache-control':'no-store'}); res.end(datos);
    }catch(e){ res.writeHead(404); res.end('No encontrado'); }
  });
  return new Promise(ok => servidor.listen(puerto, '127.0.0.1', () => ok({servidor, url:`http://localhost:${servidor.address().port}/`})));
}
if(process.argv[1] === fileURLToPath(import.meta.url)) console.log((await servir(8000)).url);
