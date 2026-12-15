// Foto referensi tidak mengungkap model/nomor komponen. Null = belum diverifikasi.
export const STATUS = Object.freeze({ COMPATIBLE:'COMPATIBLE', INCOMPATIBLE:'INCOMPATIBLE', UNKNOWN:'NEEDS VERIFICATION' });
export const referenceSpecs = Object.freeze({
 cpu:{socket:null}, motherboard:{socket:null,ramType:null,storageInterfaces:null,gpuSlot:null,cpuPower:null,fanHeaders:null},
 ram:{type:null}, ssd:{interface:'SATA'}, hdd:{interface:'SATA'}, gpu:{interface:null,lengthMm:null,powerConnector:null},
 psu:{cpuPower:null,gpuPower:null,sataPower:null}, casing:{gpuMaxLengthMm:null,radiatorSizesMm:null}, cooler:{socketSupport:null,radiatorSizeMm:null,connector:null}
});
const compare=(a,b)=>a==null||b==null?STATUS.UNKNOWN:a===b?STATUS.COMPATIBLE:STATUS.INCOMPATIBLE;
const includes=(list,item)=>list==null||item==null?STATUS.UNKNOWN:list.includes(item)?STATUS.COMPATIBLE:STATUS.INCOMPATIBLE;
const maxFit=(size,max)=>size==null||max==null?STATUS.UNKNOWN:size<=max?STATUS.COMPATIBLE:STATUS.INCOMPATIBLE;
export function evaluateCompatibility(s){
 const {cpu={},motherboard:m={},ram={},ssd={},hdd={},gpu={},psu={},casing={},cooler={}}=s;
 return [
  {id:'cpu-socket',label:'Socket CPU dan motherboard',status:compare(cpu.socket,m.socket)},
  {id:'ram',label:'Jenis RAM',status:compare(ram.type,m.ramType)},
  {id:'ssd',label:'Antarmuka SSD',status:includes(m.storageInterfaces,ssd.interface)},
  {id:'hdd',label:'Antarmuka HDD',status:includes(m.storageInterfaces,hdd.interface)},
  {id:'gpu-slot',label:'Slot GPU',status:compare(gpu.interface,m.gpuSlot)},
  {id:'eps',label:'Daya CPU EPS',status:compare(psu.cpuPower,m.cpuPower)},
  {id:'gpu-power',label:'Daya GPU',status:compare(psu.gpuPower,gpu.powerConnector)},
  {id:'sata-power',label:'Daya SATA',status:psu.sataPower==null?STATUS.UNKNOWN:psu.sataPower>=2?STATUS.COMPATIBLE:STATUS.INCOMPATIBLE},
  {id:'gpu-size',label:'Panjang GPU dan casing',status:maxFit(gpu.lengthMm,casing.gpuMaxLengthMm)},
  {id:'radiator',label:'Ukuran radiator dan casing',status:includes(casing.radiatorSizesMm,cooler.radiatorSizeMm)},
  {id:'cooler-socket',label:'Dudukan cooler dan socket',status:includes(cooler.socketSupport,cpu.socket)},
  {id:'fan',label:'Konektor kipas / pompa',status:includes(m.fanHeaders,cooler.connector)}
 ];
}
// Konfigurasi hipotetis untuk latihan logika saja, bukan identifikasi dari foto.
export const trainingSpecs = Object.freeze({
 cpu:{socket:'AM5'},motherboard:{socket:'AM5',ramType:'DDR5',storageInterfaces:['SATA'],gpuSlot:'PCIe x16',cpuPower:'EPS 8-pin',fanHeaders:['CPU_FAN','AIO_PUMP']},
 ram:{type:'DDR5'},ssd:{interface:'SATA'},hdd:{interface:'SATA'},gpu:{interface:'PCIe x16',lengthMm:250,powerConnector:'PCIe 8-pin'},
 psu:{cpuPower:'EPS 8-pin',gpuPower:'PCIe 8-pin',sataPower:2},casing:{gpuMaxLengthMm:320,radiatorSizesMm:[240]},cooler:{socketSupport:['AM5'],radiatorSizeMm:240,connector:'AIO_PUMP'}
});
export const partRules={cpu:['cpu-socket'],ram:['ram'],ssd:['ssd'],hdd:['hdd'],gpu:['gpu-slot','gpu-power','gpu-size'],psu:['eps','gpu-power','sata-power'],cooler:['cooler-socket','radiator','fan'],motherboard:['cpu-socket','ram','ssd','hdd','gpu-slot']};
export function validatePartCompatibility(part,specs){
 const checks=evaluateCompatibility(specs).filter(x=>(partRules[part]||[]).includes(x.id));
 const issue=checks.find(x=>x.status===STATUS.INCOMPATIBLE)||checks.find(x=>x.status===STATUS.UNKNOWN);
 return issue?{ok:false,code:issue.status,reason:`${issue.label}: ${issue.status===STATUS.UNKNOWN?'spesifikasi belum cukup untuk diverifikasi':'spesifikasi tidak cocok'}.`}:{ok:true,code:STATUS.COMPATIBLE,reason:'Konfigurasi latihan memenuhi pemeriksaan komponen ini.'};
}
