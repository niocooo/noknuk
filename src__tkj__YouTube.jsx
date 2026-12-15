import React, {useState} from 'react';
import snapshot from './src__tkj__youtube-videos.json';

const CHANNEL = 'https://www.youtube.com/channel/UCIvlyb5bW3V3SwGXhDeq6OA';
function Video({video}) {
  const [playing, setPlaying] = useState(false);
  const watch = `https://www.youtube.com/watch?v=${video.id}`;
  const date = new Date(video.published);
  const published = Number.isNaN(date.valueOf()) ? '' : new Intl.DateTimeFormat('id-ID', {day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(date);
  return <article className="youtube-video">
    <div className="youtube-video-media">
      {playing ? <iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy"/> :
        <button className="youtube-play" onClick={()=>setPlaying(true)} aria-label={`Putar ${video.title}`}>
          <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy"/>
          <span>▶</span>
        </button>}
    </div>
    <div className="youtube-video-info"><small>{published}</small><h3>{video.title}</h3><a href={watch} target="_blank" rel="noopener noreferrer">Tonton di YouTube ↗</a></div>
  </article>;
}
export default function YouTube(){
 const updated = snapshot.updatedAt ? new Date(snapshot.updatedAt) : null;
 const updatedText=updated&&!Number.isNaN(updated.valueOf())?new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(updated):'';
 return <section className="section youtube-section" id="youtube">
   <div className="section-title"><div><span className="overline">KONTEN &amp; BERBAGI PENGETAHUAN</span><h2>YouTube –<br/><em>NickzzzOfficial.</em></h2></div><p>Ikuti cerita, praktik, dan pembelajaran teknologi melalui channel YouTube.</p></div>
   <div className="youtube-panel"><img className="youtube-avatar" src="/assets/nickzzz-profile.jpg" alt="Foto profil channel YouTube NickzzzOfficial" loading="lazy"/><div className="youtube-profile-copy"><span className="youtube-label">▶ YOUTUBE CHANNEL</span><h3>NickzzzOfficial</h3><p>Video, praktik, dan perjalanan belajar di dunia teknologi.</p><div className="youtube-actions"><a className="button primary" href={CHANNEL} target="_blank" rel="noopener noreferrer">Kunjungi Channel ↗</a><a className="button secondary" href={`${CHANNEL}?sub_confirmation=1`} target="_blank" rel="noopener noreferrer">Subscribe ↗</a></div></div></div>
   <div className="youtube-videos-head"><div><span className="overline">VIDEO TERBARU</span><h3>Video dari channel</h3></div><a href={`${CHANNEL}/videos`} target="_blank" rel="noopener noreferrer">Lihat semua video ↗</a></div>
   {snapshot.videos.length ? <div className="youtube-video-grid">{snapshot.videos.map(v=><Video key={v.id} video={v}/>)}</div> : <p className="youtube-note">Belum ada video publik pada snapshot. Kunjungi channel untuk melihat konten terbaru.</p>}
   <p className="youtube-note">Daftar video berdasarkan snapshot feed publik{updatedText?` yang diperbarui ${updatedText}`:''}; tidak diperbarui otomatis saat halaman dibuka. Jika pemutar dibatasi, gunakan tautan “Tonton di YouTube”.</p>
 </section>
}
