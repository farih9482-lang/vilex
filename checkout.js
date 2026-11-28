export function playerIdentity(edition,name){
 const base=String(name??'').trim().replace(/^\.+/,'').trim();
 if(!['Java','Bedrock'].includes(edition)||!base||base.length>16)throw Error('Masukkan nama pemain (1–16 karakter).');
 return {edition,player:edition==='Bedrock'?'.'+base:base};
}
export function whatsappOrder(rows,edition,name){
 const {player}=playerIdentity(edition,name);
 if(!['Java','Bedrock'].includes(edition)||!player||!rows.length)throw Error('Pilih edisi dan isi nama pemain.');
 const money=n=>'Rp'+new Intl.NumberFormat('id-ID').format(n);
 const text=['Halo VilexSMP, saya ingin memesan.', 'Edisi: '+edition,'Nama pemain: '+player,'',...rows.map(({p})=>p.name+' — '+money(p.price)),'','Total: '+money(rows.reduce((sum,{p})=>sum+p.price,0))].join('\n');
 return 'https://wa.me/6285815112802?text='+encodeURIComponent(text)
}
