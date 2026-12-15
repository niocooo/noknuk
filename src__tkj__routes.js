export const PAGES = [
 {id:'beranda',label:'Beranda',href:'/'},
 {id:'tentang',label:'Tentang Saya',href:'/tentang.html'},
 {id:'pendidikan',label:'Pendidikan',href:'/pendidikan.html'},
 {id:'fokus',label:'Fokus Belajar TKJ',href:'/fokus-belajar.html'},
 {id:'lab',label:'Laboratorium Digital',href:'/laboratorium.html'},
 {id:'proyek',label:'Proyek & Dokumentasi',href:'/proyek.html'},
 {id:'sertifikat',label:'Sertifikat & Penghargaan',href:'/sertifikat.html'},
 {id:'cita-cita',label:'Cita-Cita',href:'/cita-cita.html'},
 {id:'hobi',label:'Hobi',href:'/hobi.html'},
 {id:'youtube',label:'YouTube',href:'/youtube.html'}
];
export function resolvePage(path){if(path==='/'||path==='/index.html')return 'beranda';return PAGES.find(p=>p.href===path)?.id||'beranda'}
// Tautan lama dari situs satu halaman tetap dapat dibuka.
export const OLD_FRAGMENTS={ '#home':'/', '#profil':'/tentang.html#profil', '#fokus':'/fokus-belajar.html#fokus', '#materi':'/fokus-belajar.html#materi', '#digital-lab':'/laboratorium.html#digital-lab', '#lab':'/laboratorium.html#lab', '#network':'/laboratorium.html#network', '#proyek':'/proyek.html#proyek', '#dokumentasi':'/proyek.html#dokumentasi', '#portofolio-lama':'/proyek.html#portofolio-lama', '#cita-cita':'/cita-cita.html#cita-cita', '#hobi':'/hobi.html#hobi', '#youtube':'/youtube.html#youtube', '#sertifikat':'/sertifikat.html#sertifikat' };
