// Validasi geometri sederhana AABB: bukan mesin fisika 3D kontinu.
export function overlaps(a,b){return [0,1,2].every(i=>Math.abs(a.center[i]-b.center[i])<(a.size[i]+b.size[i])/2-0.001)}
export function validatePlacement({part,point,rotation,unlocked,compatibility,installed}){
 if(part.req&&!unlocked)return {ok:false,code:'LOCKED',reason:'Buka pengunci komponen terlebih dahulu.'};
 if(!compatibility.ok)return compatibility;
 if(rotation%4!==0)return {ok:false,code:'ORIENTATION',reason:'Orientasi salah. Sejajarkan tanda komponen dengan slot.'};
 if(!point||Math.hypot(point[0]-part.target[0],point[2]-part.target[2])>.7)return {ok:false,code:'POSITION',reason:'Posisi belum tepat. Lepaskan lebih dekat ke titik pemasangan.'};
 const permitted=(a,b)=>a==='motherboard'||b==='motherboard'||(a==='cooler'&&b==='cpu')||(a==='cpu'&&b==='cooler');
 const collision=installed.find(other=>!permitted(part.id,other.id)&&overlaps({center:part.target,size:part.size},{center:other.target,size:other.size}));
 if(collision)return {ok:false,code:'COLLISION',reason:`Lokasi bertabrakan dengan ${collision.name}.`};
 return {ok:true,code:'OK',reason:'Posisi dan orientasi valid pada model latihan.'};
}
export function validateWire(wire,source,target){if(!wire)return {ok:false,reason:'Pilih kabel terlebih dahulu.'};if(source!==wire.from)return {ok:false,reason:`Sumber salah. ${wire.name} dimulai dari ${wire.from}.`};if(target!==wire.to)return {ok:false,reason:`Tujuan salah. ${wire.name} harus menuju ${wire.to}.`};return {ok:true,reason:'Kabel terhubung.'}}
export function diagnose({parts=[],wires=[],peripherals=[],panelClosed=false}){
 const problems=[];for(const id of ['cpu','ram','cooler','motherboard','psu','gpu','ssd'])if(!parts.includes(id))problems.push({code:'PART-'+id.toUpperCase(),message:`${id.toUpperCase()} belum terpasang.`});
 for(const id of ['atx','eps','gpu','ssddata','ssdpower','fan','pump','front'])if(!wires.includes(id))problems.push({code:'CABLE-'+id.toUpperCase(),message:`Kabel ${id} belum terhubung.`});
 if(!peripherals.includes('monitor'))problems.push({code:'DISPLAY',message:'Monitor belum terhubung.'});if(!peripherals.includes('power'))problems.push({code:'POWER',message:'Kabel daya belum terhubung.'});
 return {ok:problems.length===0,problems,panelClosed};
}
// Pendekatan swept-AABB tersampling: mengembalikan posisi aman terakhir.
// Ini menghindari lompatan melewati kotak penghalang pada bidang drag latihan,
// bukan simulasi rigid-body atau deteksi segitiga mesh.
export function sweepDrag(from,to,size,obstacles,step=.025){
 const distance=Math.hypot(...to.map((n,i)=>n-from[i]));
 const steps=Math.max(1,Math.ceil(distance/step));let last=from;
 for(let i=1;i<=steps;i++){
  const t=i/steps,point=from.map((n,j)=>n+(to[j]-n)*t);
  const hit=obstacles.find(o=>overlaps({center:point,size},o));
  if(hit)return {point:last,blocked:true,obstacle:hit.id};
  last=point;
 }
 return {point:last,blocked:false,obstacle:null};
}
export const REQUIRED_FASTENERS=['mb1','mb2','mb3','mb4','psu1','psu2','gpuLatch','ssdBay','hddBay'];
export function canClosePanel({parts=[],wires=[],fasteners=[],activeDrag=false}){
 if(activeDrag)return {ok:false,reason:'Selesaikan gerakan komponen atau kabel terlebih dahulu.'};
 let missingParts=['cpu','ram','ssd','hdd','cooler','motherboard','psu','gpu'].filter(x=>!parts.includes(x));
 let missingWires=['atx','eps','gpu','ssddata','ssdpower','hdddata','hddpower','fan','pump','front','usb','audio'].filter(x=>!wires.includes(x));
 let missingFasteners=REQUIRED_FASTENERS.filter(x=>!fasteners.includes(x));
 if(missingParts.length||missingWires.length||missingFasteners.length)return {ok:false,reason:`Periksa ${missingParts.length} komponen, ${missingWires.length} kabel, dan ${missingFasteners.length} pengunci yang belum selesai.`};
 return {ok:true,reason:'Checklist virtual terpenuhi; posisi kabel belum diuji secara fisik.'};
}
export function simulatePost(state){
 const result=diagnose(state);const problems=[...result.problems];
 if(!state.panelClosed)problems.push({code:'PANEL',message:'Panel belum ditutup dalam prosedur latihan ini.'});
 if(!state.peripherals?.includes('keyboard'))problems.push({code:'KEYBOARD',message:'Keyboard belum terhubung untuk navigasi BIOS.'});
 if(!state.peripherals?.includes('mouse'))problems.push({code:'MOUSE',message:'Mouse belum terhubung.'});
 if(!state.parts?.includes('hdd'))problems.push({code:'HDD',message:'HDD tidak terdeteksi dalam konfigurasi latihan.'});
 return {ok:problems.length===0,problems};
}
