import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname} from 'node:path';
import {siteSettings} from '../config/site.mjs';

const {base}=siteSettings();
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.woff':'font/woff','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain'};
export const server=createServer(async(req,res)=>{
  const url=req.url.split('?')[0];
  const file=url.slice(base.length)+(url.endsWith('/')?'index.html':'');
  try {
    if(!url.startsWith(base)||!/^[a-zA-Z0-9._/-]+$/.test(file)||file.includes('..'))throw Error();
    const body=await readFile('dist/'+file);
    res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream'}).end(body);
  } catch {
    res.writeHead(404,{'Content-Type':types['.html']}).end(await readFile('dist/404.html'));
  }
}).listen(Number(process.env.TEST_PORT||4321),'127.0.0.1');