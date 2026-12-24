import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import DynamicLanyard from './components/DynamicLanyard'
import './styles.css'

const projectFeatures = ['Transaksi tunai, kasbon, dan pembayaran campuran.', 'Manajemen stok barang.', 'Kasbon dan cicilan pelanggan.', 'Laporan harian melalui WhatsApp.', 'Mode demo tanpa login.']
const projects = [
  { name: 'Virtual AI Office', description: 'Dashboard tim AI kreatif.', status: 'Live (demo)', detail: 'Tidak tersedia sebagai link publik.' },
  { name: 'OAuth Hub', description: 'Dashboard OAuth lokal.', status: 'Milestone 1 selesai', detail: 'Berjalan lokal, tanpa link publik.' },
  { name: 'TEFA Bakery', description: 'Website dan manual book.', status: 'Selesai', detail: 'Project selesai.' },
  { name: 'Pungut Sampah', description: 'Konsep dan riset pasar.', status: 'Konsep', detail: 'Masih dalam tahap konsep dan riset pasar.' },
]
const skills = ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Firebase', 'PostgreSQL', 'PHP', 'MySQL', 'Linux / Fedora', 'Git / GitHub']

function OtherProjects() {
  const [active, setActive] = useState(0)
  const current = projects[active]
  return <section id="project-lainnya" className="other-projects section-wrap" aria-labelledby="other-projects-title">
    <div className="section-heading"><p className="eyebrow">Project lainnya</p><h2 id="other-projects-title">Yang sedang dibangun</h2></div>
    <div className="arc-layout">
      <div className="arc-list" role="list" aria-label="Daftar project lainnya">
        {projects.map((project, index) => <button key={project.name} className={`arc-item ${active === index ? 'is-active' : ''}`} onClick={() => setActive(index)} onFocus={() => setActive(index)} onMouseEnter={() => setActive(index)} role="listitem" aria-pressed={active === index}><span>{String(index + 1).padStart(2, '0')}</span><strong>{project.name}</strong></button>)}
      </div>
      <article className="project-focus" aria-live="polite"><p className="eyebrow">Project aktif</p><h3>{current.name}</h3><p>{current.description}</p><span className="status">{current.status}</span><small>{current.detail}</small></article>
    </div>
  </section>
}

function App() {
  return <div className="site-shell">
    <header className="navbar"><a className="brand" href="#beranda" aria-label="GHOGO, kembali ke beranda">GHOGO<span>.</span></a><nav className="nav-links" aria-label="Navigasi utama"><a href="#beranda">Beranda</a><a href="#project">Project</a><a href="#project-lainnya">Project lainnya</a><a href="#keahlian">Keahlian</a><a href="#tentang">Tentang</a><a href="#jasa">Jasa</a><a href="#kontak">Kontak</a></nav><a className="nav-cta" href="https://wa.me/[ISI: nomor WhatsApp]">WhatsApp</a></header>
    <main>
      <section id="beranda" className="hero section-wrap" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">Mahasiswa Informatika Polije</p><h1 id="hero-title">Moch. Reza Practika</h1><p className="hero-role">Ghogo, developer yang membangun aplikasi web untuk masalah nyata UMKM.</p><p className="hero-description">Berfokus pada pengembangan aplikasi web yang membantu bisnis dan UMKM bekerja lebih efektif melalui teknologi.</p><div className="hero-actions"><a className="button button-primary" href="#project">Lihat project</a><a className="button button-outline" href="https://wa.me/[ISI: nomor WhatsApp]">Hubungi via WhatsApp</a></div><a className="github-link" href="https://github.com/rezapratickaa" target="_blank" rel="noreferrer">GitHub / rezapratickaa</a></div><div className="lanyard-stage" aria-label="Kartu identitas Reza Practika"><div className="lanyard-line" aria-hidden="true" /><DynamicLanyard /></div></section>
      <section id="project" className="featured-project section-wrap" aria-labelledby="project-title"><div className="section-heading"><p className="eyebrow">Project unggulan</p><h2 id="project-title">KasirWarung</h2></div><div className="project-grid"><div className="project-preview" role="img" aria-label="Placeholder screenshot KasirWarung">[ISI: screenshot KasirWarung]</div><div className="project-detail"><div className="status">Live, MVP selesai</div><p className="project-description">Aplikasi POS untuk membantu warung kelontong mengelola transaksi penjualan, stok barang, dan kasbon pelanggan.</p><ul className="feature-list">{projectFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul><div className="tech-list" aria-label="Teknologi KasirWarung">{['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Firebase', 'PostgreSQL'].map((tech) => <span key={tech}>{tech}</span>)}</div><a className="button button-primary" href="https://kasirwarung.ai.studio" target="_blank" rel="noreferrer">Coba demo</a></div></div></section>
      <OtherProjects />
      <section id="keahlian" className="skills-section section-wrap" aria-labelledby="skills-title"><div className="section-heading"><p className="eyebrow">Tech stack & keahlian</p><h2 id="skills-title">Alat untuk solusi nyata</h2></div><div className="skills-list" aria-label="Daftar teknologi dan keahlian">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="text-loop" aria-hidden="true">{skills.join('  /  ')}  /  {skills.join('  /  ')}</div></section>
      <section id="tentang" className="about-section section-wrap" aria-labelledby="about-title"><div className="about-image" role="img" aria-label="Placeholder foto Reza Practika dengan inisial RP">RP</div><div className="about-copy"><p className="eyebrow">Tentang</p><h2 id="about-title">Di balik kode, ada solusi yang ingin dibangun.</h2><p>Mahasiswa Informatika Politeknik Negeri Jember yang berfokus pada pengembangan aplikasi web, khususnya solusi digital untuk UMKM. Saya percaya bahwa teknologi harus mampu menyelesaikan permasalahan nyata.</p></div></section>
      <section id="jasa" className="services-section" aria-labelledby="services-title"><div className="section-wrap"><div className="section-heading"><p className="eyebrow">Jasa pembuatan website</p><h2 id="services-title">Bangun kehadiran digital untuk bisnismu.</h2></div><div className="service-grid">{[['Landing Page','Website satu halaman untuk memperkenalkan produk atau layanan.'],['Company Profile','Website profesional untuk memperkenalkan perusahaan dan produk.'],['Web Aplikasi UMKM','Aplikasi web untuk membantu operasional bisnis dan UMKM.']].map(([name, description]) => <article className="service-card" key={name}><h3>{name}</h3><p>{description}</p><strong>[ISI: harga mulai dari]</strong></article>)}</div><div className="process"><p className="eyebrow">Proses kerja</p><ol><li>Diskusi kebutuhan</li><li>Desain</li><li>Pengerjaan dan revisi</li><li>Serah terima dan panduan</li></ol></div><div className="faq"><p className="eyebrow">FAQ</p><details><summary>Apakah bisa membuat website untuk UMKM?</summary><p>Ya, fokus layanan mencakup solusi digital untuk kebutuhan bisnis dan UMKM.</p></details><details><summary>Bagaimana proses pengerjaannya?</summary><p>Dimulai dari diskusi kebutuhan, desain, pengerjaan dan revisi, lalu serah terima serta panduan.</p></details></div><a className="button service-cta" href="https://wa.me/[ISI: nomor WhatsApp]">Diskusikan kebutuhanmu</a></div></section>
      <section id="kontak" className="contact-section section-wrap" aria-labelledby="contact-title"><p className="eyebrow">Kontak</p><h2 id="contact-title">Punya ide? Mari bangun sesuatu bersama.</h2><div className="contact-links"><a href="https://wa.me/[ISI: nomor WhatsApp]">WhatsApp: [ISI: nomor WhatsApp]</a><a href="mailto:[ISI: alamat email]">Email: [ISI: alamat email]</a><a href="https://github.com/rezapratickaa" target="_blank" rel="noreferrer">GitHub: github.com/rezapratickaa</a></div><a className="button button-primary" href="https://wa.me/[ISI: nomor WhatsApp]">Hubungi via WhatsApp</a></section>
    </main>
  </div>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
