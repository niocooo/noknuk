import {test} from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';
const data=JSON.parse(await readFile(new URL('./src__tkj__youtube-videos.json',import.meta.url),'utf8'));
test('snapshot memakai ID channel yang diberikan dan ID video valid',()=>{assert.equal(data.channelId,'UCIvlyb5bW3V3SwGXhDeq6OA');assert.ok(data.videos.length<=3);for(const v of data.videos){assert.match(v.id,/^[A-Za-z0-9_-]{11}$/);assert.ok(v.title);assert.ok(!Number.isNaN(Date.parse(v.published)))}});
test('video tersusun berdasarkan tanggal publikasi terbaru',()=>{for(let i=1;i<data.videos.length;i++)assert.ok(Date.parse(data.videos[i-1].published)>=Date.parse(data.videos[i].published))});
