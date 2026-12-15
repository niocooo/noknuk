import React,{useEffect,useRef,useState} from 'react';
import {CERTIFICATES} from './src__tkj__certificates.js';

export default function Certificates(){
 const [active,setActive]=useState(null),[zoom,setZoom]=useState(1);
 const closeRef=useRef(null),lastFocus=useRef(null);
 function open(cert){lastFocus.current=document.activeElement;setZoom(1);setActive(cert)}
 function close(){setActive(null);setZoom(1);requestAnimationFrame(()=>lastFocus.current?.focus())}
 useEffect(()=>{if(!active)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';closeRef.current?.focus();const onKey=e=>{if(e.key==='Escape')close()};window.addEventListener('keydown',onKey);return()=>{document.body.style.overflow=old;window.removeEventListener('keydown',onKey)}},[active]);
 return <section className="section certificates-page" id="sertifikat">
  <div className="certificates-hero"><div><span className="overline">ARSIP DOKUMENTASI / KARYA SASTRA</span><h1>Sertifikat &amp;<br/><em>Penghargaan.</em></h1><p>Dokumentasi keikutsertaan dan penghargaan dalam kegiatan sastra tingkat nasional.</p></div><div className="certificates-count"><span>ARSIP SERTIFIKAT</span><strong>03</strong><small>Dokumentasi asli</small></div></div>
  <div className="certificates-grid">{CERTIFICATES.map((c,i)=><article className="certificate-card" key={c.id}>
   <button className="certificate-preview" onClick={()=>open(c)} aria-label={`Perbesar sertifikat ${c.title}`}><img src={c.image} alt={`Sertifikat ${c.title}`} loading="lazy"/><span>⌕ &nbsp; Lihat sertifikat</span></button>
   <div className="certificate-body"><div className="certificate-meta"><span>{String(i+1).padStart(2,'0')} / SASTRA</span><span>{c.level}</span></div><h2>{c.title}</h2><span className="certificate-status">{c.status}</span><dl><div><dt>{c.id==='cerpen'?'Kegiatan':'Bidang'}</dt><dd>{c.field}</dd></div><div><dt>Tema</dt><dd>{c.theme}</dd></div>{c.work&&<div><dt>Judul puisi</dt><dd>{c.work}</dd></div>}{c.organizer&&<div><dt>Penyelenggara</dt><dd>{c.organizer}</dd></div>}<div><dt>Peserta</dt><dd>{c.participants}</dd></div></dl><button className="certificate-detail-btn" onClick={()=>open(c)}>Lihat detail sertifikat <span>↗</span></button></div>
  </article>)}</div><p className="certificate-note">Tampilan sertifikat diambil dari gambar asli yang diunggah. Bagian antarmuka ponsel di luar sertifikat disisihkan untuk memudahkan pembacaan; gambar unggahan utuh tetap tersedia pada tampilan detail.</p>
  {active&&<div className="certificate-overlay" onClick={close} role="presentation"><div className="certificate-dialog" role="dialog" aria-modal="true" aria-label={`Detail sertifikat ${active.title}`} onClick={e=>e.stopPropagation()}>
   <div className="certificate-dialog-head"><div><span className="overline">DETAIL SERTIFIKAT</span><h2>{active.title}</h2></div><button ref={closeRef} className="certificate-close" aria-label="Tutup detail sertifikat" onClick={close}>✕</button></div>
   <div className="certificate-toolbar"><div><button onClick={()=>setZoom(z=>Math.max(1,Number((z-.5).toFixed(1))))} disabled={zoom<=1} aria-label="Perkecil sertifikat">−</button><span>{Math.round(zoom*100)}%</span><button onClick={()=>setZoom(z=>Math.min(3,Number((z+.5).toFixed(1))))} disabled={zoom>=3} aria-label="Perbesar sertifikat">+</button><button onClick={()=>setZoom(1)} disabled={zoom===1}>Reset</button></div><a href={active.original} target="_blank" rel="noopener noreferrer">Buka gambar unggahan utuh ↗</a></div>
   <div className="certificate-zoom-area" tabIndex="0" aria-label="Area gambar sertifikat, geser untuk melihat saat diperbesar"><img src={active.image} alt={`Sertifikat ${active.title}; ${active.status}`} style={{width:`${zoom*100}%`,maxWidth:'none'}}/></div>
   <p className="certificate-dialog-hint">Gunakan tombol + untuk memperbesar dan geser area gambar untuk melihat detail. Ketajaman bergantung pada resolusi gambar unggahan.</p>
  </div></div>}
 </section>
}
