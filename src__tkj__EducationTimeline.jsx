import React, {useEffect, useRef, useState} from 'react';

const education = [
  { level: 'SD', school: 'SD Al Jihad Asthana Brondong', years: '2014–2020', symbol: '✦', stage: 'Sekolah Dasar (SD)' },
  { level: 'MTs', school: 'MTs Maslakulhuda', years: '2020–2023', symbol: '◇', stage: 'Madrasah Tsanawiyah (MTs)' },
  { level: 'SMK', school: 'SMKN 1 Brondong', years: '2024–2027', symbol: '▣', stage: 'Sekolah Menengah Kejuruan (SMK)', major: 'Teknik Komputer dan Jaringan (TKJ)' }
];

export default function EducationTimeline() {
  const container = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div className={`education-block ${visible ? 'education-visible' : ''}`} ref={container}>
    <div className="education-head">
      <div><span className="overline">PROFIL SAYA &amp; RIWAYAT PENDIDIKAN</span><h3>Education <em>Journey.</em></h3></div>
      <div className="education-person"><strong>Mohammad Nico Agustian</strong><span>Teknik Komputer dan Jaringan</span></div>
    </div>
    <ol className="education-timeline">
      {education.map((item, index) => <li className="education-item" key={item.level} style={{'--education-index': index}}>
        <span className="education-node" aria-hidden="true">{item.symbol}</span>
        <div className={`education-card ${item.level === 'SMK' ? 'education-current' : ''}`}>
          <div className="education-card-top"><span className="education-level">{item.level}</span><span className="education-years">{item.years}</span></div>
          <h4>{item.school}</h4><p>{item.stage}</p>
          {item.major && <p>Jurusan: {item.major}</p>}
        </div>
      </li>)}
    </ol>
  </div>;
}
