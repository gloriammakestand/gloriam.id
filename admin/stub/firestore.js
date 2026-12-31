
const L=(i,x)=>({id:'lama'+i,nama:'Contoh Lama '+i,wa:'0812000000'+(i%3),alamat:'Jl. Contoh',produk:'Kaos Contoh',warna:'Hitam',size:'L',harga:'Rp 135.000',tipeBayar:'lunas',dp:'',status:'approved',createdAt:'2026-0'+(i+1)+'-10T03:00:00.000Z',...x});
const D={gloriam:{orders:[L(1),L(2,{tipeBayar:'dp',dp:'60000'}),L(3,{status:'pending'}),L(4,{status:'rejected',produk:[{nama:'Kaos A',warna:'Putih',size:'M'},{nama:'Kaos B',warna:'Hitam',size:'XL'}],produkText:'Kaos A, Kaos B',harga:270000}),{id:'baru1',nama:'Contoh Baru',email:'baru@contoh.id',wa:'08120000001',alamat:'Jl. Baru, Kec. Contoh, Kota Contoh, DIY 55000',produk:[{nama:'Kaos A',warna:'Hitam',size:'L'}],hargaKaos:135000,ongkir:12000,totalAkhir:147000,status:'lunas',orderNo:'KAOS-A-3112-AAA',kodePelunasan:'GLRM-ABC234',isPO:false,createdAt:'2026-12-31T03:00:00.000Z'}],customers:[{id:'c1',uid:'c1',email:'baru@contoh.id',createdAt:'2026-12-31T03:00:00.000Z'}],produk:[{id:'p1',nama:'Kaos A',harga:'135000',badge:'ready',warna:'Hitam/Putih',thumbnail:'',order:1,createdAt:'2026-01-01'}]},
city:{aktivitas:[{id:'x_abcdefgh1',dev:'abcdefgh1',ua:'Android \u00b7 Chrome',ev:[Date.now()-9e5+'|gloriam|buka|/',Date.now()-8e5+'|gloriam|buka|/kaos-a',Date.now()-7e5+'|gloriam|ukuran|L']},{id:'x_zzzzzzzz2',dev:'zzzzzzzz2',ua:'iPhone \u00b7 Safari',ev:[Date.now()-5e5+'|web|buka|/']}],stats:[]}};
const P=db=>/gloriam/.test(db.p)?D.gloriam:/city/.test(db.p)?D.city:{};
export const getFirestore=a=>({p:a.options.projectId});
export const collection=(db,...k)=>({db,k});export const doc=(db,...k)=>({db,k,d:1,id:k[k.length-1]});export const query=(c)=>c;
const S=r=>{const l=(P(r.db)[r.k.join('/')]||[]);const docs=l.map(x=>({id:x.id,data:()=>{const{id,...y}=x;return y},ref:{}}));return{docs,size:docs.length,empty:!docs.length,forEach:f=>docs.forEach(f),metadata:{}}};
const N={exists:()=>false,data:()=>undefined,metadata:{}};
export const getDocs=async r=>S(r);export const getDoc=async()=>N;export const onSnapshot=(r,f)=>{setTimeout(()=>f(r.d?N:S(r)),20);return()=>{}};
export const getCountFromServer=async r=>({data:()=>({count:S(r).size})});

export const Timestamp={};
export const addDoc=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const arrayUnion=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const deleteDoc=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const deleteField=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const limit=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const orderBy=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const runTransaction=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const serverTimestamp=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const setDoc=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const updateDoc=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const where=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};
export const writeBatch=async()=>{throw Object.assign(new Error("uji"),{code:"uji"})};