import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {initialize,route} from './store.js';
import {page} from './shell.js';
const database=new DatabaseSync(':memory:');
const sql={exec:(query,...args)=>database.prepare(query).all(...args)};
initialize(sql);
const server=createServer(async(req,res)=>{
 try{
 const url=new URL(req.url,'http://localhost');
 let response;
 if(url.pathname.startsWith('/api/')){
 const chunks=[];for await(const chunk of req)chunks.push(chunk);
 response=await route(new Request(url,{method:req.method,body:chunks.length?Buffer.concat(chunks):undefined}),sql);
 }else if(['/app.css','/app.js'].includes(url.pathname)){
 response=new Response(await readFile(new URL('./public'+url.pathname,import.meta.url)),{headers:{'Content-Type':url.pathname.endsWith('.css')?'text/css':'text/javascript'}});
 }else if(['/','/toko','/toko.html'].includes(url.pathname))response=page();
 else response=new Response('Not found',{status:404});
 res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))
 }catch{res.writeHead(500);res.end('Preview error')}
});
server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('Preview VilexSMP: http://localhost:'+server.address().port+'/toko'));
