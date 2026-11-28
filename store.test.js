import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {route,initialize} from './store.js';
function setup(){
 const db=new DatabaseSync(':memory:');
 const sql={exec:(query,...args)=>db.prepare(query).all(...args)};
 initialize(sql);
 const call=(path,method='GET',data,token)=>route(new Request('https://test/api/'+path,{method,headers:token?{Authorization:'Bearer '+token}:{},body:JSON.stringify(data)}),sql,'test-only');
 return {call,sql}
}
test('Harga katalog dan port khusus Bedrock',async()=>{
 const {call}=setup();const products=await (await call('products')).json();
 assert.deepEqual(products.filter(p=>p.category==="Rank").map(p=>[p.name,p.price]),[["Hero", 5000], ["Legend", 15000], ["Master", 30000], ["Hunter", 50000], ["Titan", 75000]]);
 const html=readFileSync(new URL('./src/App.jsx',import.meta.url),'utf8');
 assert.match(html,/PORT BEDROCK/);assert.ok(html.includes("play.vilexsmp.xyz"));
 assert.doesNotMatch(html,/admin.html/)
});
test('Rute pengelolaan telah dihapus',async()=>{
 const {call}=setup();for(const path of ['orders','price','complete'])assert.equal((await call('admin/'+path)).status,404)
});
test('Pesanan dan retry menyimpan satu transaksi',async()=>{
 const {call,sql}=setup(),body={id:'legend',player:'Alex',price:15000,key:crypto.randomUUID()};
 assert.equal((await call('orders','POST',body)).status,201);
 assert.equal((await call('orders','POST',body)).status,200);
 assert.equal([...sql.exec('SELECT * FROM orders')].length,1);
 assert.equal((await call('orders','POST',{...body,price:1})).status,409)
});
test('Menolak nama kosong dan produk yang tidak ada',async()=>{
 const {call}=setup();assert.equal((await call('orders','POST',{player:''})).status,400);
 assert.equal((await call('orders','POST',{player:'Alex',id:'unknown'})).status,404)
});
