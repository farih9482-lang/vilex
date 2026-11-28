import test from 'node:test';import assert from 'node:assert/strict';
import {products} from './catalog.js';import {whatsappOrder} from './checkout.js';
test('Paket dan layanan memiliki harga sesuai daftar',()=>{assert.deepEqual(products.filter(p=>p.tier).map(p=>p.price),[80000,125000,175000,250000,300000]);assert.deepEqual(products.filter(p=>p.category==='Layanan').map(p=>p.price),[5000,2000,2000,2000,20000])});
test('Java dan Bedrock membuka WhatsApp dengan nama dan total',()=>{const rows=['sl-1','ganti-skills','ganti-model','ganti-trigger'].map(id=>({p:products.find(p=>p.id===id)}));for(const edition of ['Java','Bedrock']){const url=new URL(whatsappOrder(rows,edition,'Alex 22'));assert.equal(url.pathname,'/6285815112802');const text=url.searchParams.get('text');for(const value of [edition,'Alex 22','Rp89.000',...rows.map(r=>r.p.name)])assert.ok(text.includes(value))}assert.throws(()=>whatsappOrder(rows,'','Alex'))});
test('Bedrock memakai tepat satu titik dan Java tanpa awalan',()=>{
 const rows=[{p:products[0]}];
 for(const [edition,input,expected] of [['Bedrock','Alex','.Alex'],['Bedrock','..Alex','.Alex'],['Java','Alex','Alex']]){
 const message=new URL(whatsappOrder(rows,edition,input)).searchParams.get('text');
 assert.ok(message.split('\n').includes('Nama pemain: '+expected))
 }
 assert.throws(()=>whatsappOrder(rows,'Bedrock','...'))
});

test('Dua layanan aura tercantum dengan total Rp22.000',()=>{
 const rows=products.filter(p=>p.id.startsWith('aura-skills-max-')).map(p=>({p}));
 const message=new URL(whatsappOrder(rows,'Java','Alex')).searchParams.get('text');
 for(const line of ['Aura Skills Max 1 — Rp2.000','Aura Skills Max All — Rp20.000','Total: Rp22.000'])assert.ok(message.includes(line))
});
