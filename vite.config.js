import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {readFileSync} from 'node:fs';
const mapping=JSON.parse(readFileSync(new URL('./flat-assets-map.json',import.meta.url),'utf8'));
const files=[...new Set(Object.values(mapping)), 'portfolio-legacy.html', 'flat-assets-runtime.js'];
const copyFlat={name:'salin-aset-root',generateBundle(){for(const file of files)this.emitFile({type:'asset',fileName:file,source:readFileSync(file)});}};
export default defineConfig({plugins:[react(),copyFlat],publicDir:false,server:{host:'0.0.0.0',port:4176,strictPort:true,allowedHosts:true},build:{chunkSizeWarningLimit:1100,rollupOptions:{input:{main:'index.html',friends:'sahabat.html',pc:'pc-simulator.html',tentang:'tentang.html',pendidikan:'pendidikan.html',fokus:'fokus-belajar.html',laboratorium:'laboratorium.html',proyek:'proyek.html',citacita:'cita-cita.html',hobi:'hobi.html',youtube:'youtube.html',sertifikat:'sertifikat.html'},output:{manualChunks:{'three-vendor':['three'],'r3f-vendor':['@react-three/fiber','@react-three/drei']}}}}});
