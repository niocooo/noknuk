import {test} from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import {PAGES,resolvePage,OLD_FRAGMENTS} from './src__tkj__routes.js';

test('sepuluh halaman memiliki URL dan identitas unik',()=>{
 assert.equal(PAGES.length,10);assert.equal(new Set(PAGES.map(p=>p.href)).size,PAGES.length);assert.equal(new Set(PAGES.map(p=>p.id)).size,PAGES.length);
 for(const p of PAGES)assert.equal(resolvePage(p.href),p.id);
 assert.equal(resolvePage('/index.html'),'beranda');
});
test('file HTML ada dan memuat entry proyek yang sama',async()=>{
 for(const p of PAGES){const f=p.href==='/'?'index.html':p.href.slice(1);const html=await readFile(new URL(`./${f}`,import.meta.url),'utf8');assert.match(html,/\/src__main\.jsx/)}
});
test('tautan anchor lama mengarah ke halaman baru yang ada',async()=>{
 for(const [hash,href] of Object.entries(OLD_FRAGMENTS)){assert.ok(hash.startsWith('#'));const f=href.split('#')[0];await access(new URL(`.${f==='/'?'/index.html':f}`,import.meta.url))}
});
test('simulator PC dan halaman Sahabat tetap tersedia',async()=>{await access(new URL('./pc-simulator.html',import.meta.url));await access(new URL('./sahabat.html',import.meta.url))});
