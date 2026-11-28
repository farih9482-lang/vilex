import {products} from './catalog.js';
export function initialize(sql){
 sql.exec("CREATE TABLE IF NOT EXISTS products(id TEXT PRIMARY KEY,name TEXT,category TEXT,detail TEXT,price INTEGER)");
 sql.exec("CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,player TEXT,item TEXT,price INTEGER,status TEXT,created TEXT)");
 sql.exec("DELETE FROM products WHERE id IN ('scout','knight','relic')");
 for(const {id,name,category,detail,price} of products)sql.exec("INSERT INTO products VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,category=excluded.category,detail=excluded.detail,price=excluded.price",id,name,category,detail,price)
}
const reply=(data,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
export async function route(req,sql){
 const path=new URL(req.url).pathname, method=req.method;
 if(path==="/api/products" && method==="GET")return reply([...sql.exec("SELECT * FROM products ORDER BY rowid")]);
 if(path!=="/api/orders" || method!=="POST")return reply({error:"Rute tidak tersedia."},404);
 const body=await req.json().catch(()=>null);
 if(!body || typeof body!=="object")return reply({error:"Data tidak valid."},400);
 if(path==="/api/orders" && method==="POST"){
 if(typeof body.player!=="string"||!/^\.?[A-Za-z0-9_ ]{1,16}$/.test(body.player)||!body.player.trim())return reply({error:"Masukkan nama Minecraft yang valid."},400);
 const [product]=sql.exec("SELECT * FROM products WHERE id=?",String(body.id));
 if(!product)return reply({error:"Produk tidak ditemukan."},404);
 if(body.price!==product.price)return reply({error:"Harga berubah. Muat ulang katalog sebelum memesan."},409);
 if(typeof body.key!=="string"||!/^[0-9a-f-]{36}$/.test(body.key))return reply({error:"Kode permintaan tidak valid."},400);
 const [existing]=sql.exec("SELECT * FROM orders WHERE id=?",body.key);
 if(existing && (existing.player!==body.player||existing.item!==product.name||existing.price!==product.price))return reply({error:"Kode pesanan sudah dipakai."},409);
 if(!existing)sql.exec("INSERT INTO orders VALUES(?,?,?,?,?,?)",body.key,body.player,product.name,product.price,"Menunggu",new Date().toISOString());
 return reply({id:body.key,price:product.price},existing?200:201)
 }
 return reply({error:"Rute tidak tersedia."},404)
}
