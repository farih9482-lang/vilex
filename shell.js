export function page(){
 return new Response('<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VilexSMP — Official Store</title><link rel="stylesheet" href="/app.css"><div id="root"></div><script defer src="/app.js"></script></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}});
}
