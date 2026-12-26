import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import DynamicLanyard from './components/DynamicLanyard'
import ScrollStack, { ScrollStackItem } from './components/ScrollStack'
import './components/ScrollStack.css'
import './styles.css'

const projectFeatures = ['Transaksi tunai, kasbon, dan pembayaran campuran.', 'Manajemen stok barang.', 'Kasbon dan cicilan pelanggan.', 'Laporan harian melalui WhatsApp.', 'Mode demo tanpa login.']
const allProjects = [
  { name: 'KasirWarung', description: 'Aplikasi POS untuk membantu warung kelontong mengelola transaksi penjualan, stok barang, dan kasbon pelanggan.', status: 'Live, MVP selesai', featured: true, preview: '[ISI: screenshot KasirWarung]', features: projectFeatures, tech: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Firebase', 'PostgreSQL'], demoUrl: 'https://kasirwarung.ai.studio' },
  { name: 'Virtual AI Office', description: 'Platform manajemen tim untuk tim kreatif berbasis AI. Dashboard terpusat untuk kolaborasi dan tracking progress proyek real-time.', status: 'Live (demo)', featured: false, detail: 'Tidak tersedia sebagai link publik.', tech: ['React', 'TypeScript'] },
  { name: 'OAuth Hub', description: 'Sistem autentikasi dan manajemen izin terpusat. Milestone pertama fokus pada integrasi OAuth 2.0 dan token management lokal.', status: 'Milestone 1 selesai', featured: false, detail: 'Berjalan lokal, tanpa link publik.', tech: ['Express', 'Node.js'] },
  { name: 'TEFA Bakery', description: 'Website portfolio dan manual book digital untuk toko kue lokal. Menampilkan produk, galeri, dan panduan pemesanan online.', status: 'Selesai', featured: false, detail: 'Project selesai.', tech: ['HTML', 'CSS', 'JavaScript'] },
  { name: 'Pungut Sampah', description: 'Platform edukasi dan reward system untuk program daur ulang sampah. Riset pasar fokus pada gamifikasi partisipasi masyarakat.', status: 'Konsep', featured: false, detail: 'Masih dalam tahap konsep dan riset pasar.', tech: ['React', 'TypeScript'] },
]
const skills = ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Firebase', 'PostgreSQL', 'PHP', 'MySQL', 'Linux / Fedora', 'Git / GitHub']

function ProjectStack() {
  return (
    <section id="project-lainnya" className="project-stack-section section-wrap" aria-labelledby="project-stack-title">
      <div className="section-heading">
        <p className="eyebrow">Semua project</p>
        <h2 id="project-stack-title">Portofolio lengkap</h2>
      </div>
      <ScrollStack useWindowScroll={true} smoothScroll={false} itemDistance={24} itemStackDistance={18} stackPosition="10%" itemScale={0} baseScale={1} dimAmount={0} blurAmount={0} holdDistance={180}>
        {allProjects.map((project) => (
          <ScrollStackItem key={project.name} itemClassName="scroll-stack-project-card">
            {project.featured && <div className="project-preview" role="img" aria-label="Placeholder screenshot KasirWarung">{project.preview}</div>}
            <div className="project-content">
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              {project.features && (
                <ul className="feature-list" aria-label={`Fitur ${project.name}`}>
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}
              <div className="project-meta">
                <span className="status">{project.status}</span>
                {project.detail && <small>{project.detail}</small>}
              </div>
              {project.tech && (
                <div className="tech-list" aria-label={`Teknologi ${project.name}`}>
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
              {project.demoUrl && (
                <a className="button" href={project.demoUrl} target="_blank" rel="noreferrer">
                  Coba demo
                </a>
              )}
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  )
}

function App() {
  return <div className="site-shell">
    <header className="navbar"><a className="brand" href="#beranda" aria-label="GHOGO, kembali ke beranda">GHOGO<span>.</span></a><nav className="nav-links" aria-label="Navigasi utama"><a href="#beranda">Beranda</a><a href="#project">Project</a><a href="#project-lainnya">Project lainnya</a><a href="#keahlian">Keahlian</a><a href="#tentang">Tentang</a><a href="#jasa">Jasa</a><a href="#kontak">Kontak</a></nav><a className="nav-cta" href="https://wa.me/[ISI: nomor WhatsApp]">WhatsApp</a></header>
    <main>
      <section id="beranda" className="hero section-wrap" aria-labelledby="hero-title"><div className="hero-copy"><p className="eyebrow">Mahasiswa Informatika Polije</p><h1 id="hero-title">Moch. Reza Practika</h1><p className="hero-role">Ghogo, developer yang membangun aplikasi web untuk masalah nyata UMKM.</p><p className="hero-description">Berfokus pada pengembangan aplikasi web yang membantu bisnis dan UMKM bekerja lebih efektif melalui teknologi.</p><div className="hero-actions"><a className="button button-primary" href="#project-lainnya">Lihat project</a><a className="button button-outline" href="https://wa.me/[ISI: nomor WhatsApp]">Hubungi via WhatsApp</a></div><a className="github-link" href="https://github.com/rezapratickaa" target="_blank" rel="noreferrer">GitHub / rezapratickaa</a></div><div className="lanyard-stage" aria-label="Kartu identitas Reza Practika"><div className="lanyard-line" aria-hidden="true" /><DynamicLanyard /></div></section>
      <ProjectStack />
      <section id="keahlian" className="skills-section section-wrap" aria-labelledby="skills-title"><div className="section-heading"><p className="eyebrow">Tech stack & keahlian</p><h2 id="skills-title">Alat untuk solusi nyata</h2></div><div className="skills-list" aria-label="Daftar teknologi dan keahlian">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="text-loop" aria-hidden="true">{skills.join('  /  ')}  /  {skills.join('  /  ')}</div></section>
      <section id="tentang" className="about-section section-wrap" aria-labelledby="about-title"><div className="about-image" role="img" aria-label="Placeholder foto Reza Practika dengan inisial RP">RP</div><div className="about-copy"><p className="eyebrow">Tentang</p><h2 id="about-title">Di balik kode, ada solusi yang ingin dibangun.</h2><p>Mahasiswa Informatika Politeknik Negeri Jember yang berfokus pada pengembangan aplikasi web, khususnya solusi digital untuk UMKM. Saya percaya bahwa teknologi harus mampu menyelesaikan permasalahan nyata.</p></div></section>
      <section id="jasa" className="services-section" aria-labelledby="services-title"><div className="section-wrap"><div className="section-heading"><p className="eyebrow">Jasa pembuatan website</p><h2 id="services-title">Bangun kehadiran digital untuk bisnismu.</h2></div><div className="service-grid">{[['Landing Page','Website satu halaman untuk memperkenalkan produk atau layanan.','Rp750.000'],['Company Profile','Website profesional untuk memperkenalkan perusahaan dan produk.','Rp1.500.000'],['Web Aplikasi UMKM','Aplikasi web untuk membantu operasional bisnis dan UMKM.','Rp3.000.000']].map(([name, description, price]) => <article className="service-card" key={name}><h3>{name}</h3><p>{description}</p><strong>Mulai dari {price}</strong><small>DP 50%</small></article>)}</div><div className="process"><p className="eyebrow">Proses kerja</p><ol><li>Diskusi kebutuhan</li><li>Desain</li><li>Pengerjaan dan revisi</li><li>Serah terima dan panduan</li></ol></div><div className="faq"><p className="eyebrow">FAQ</p><details><summary>Apakah bisa membuat website untuk UMKM?</summary><p>Ya, fokus layanan mencakup solusi digital untuk kebutuhan bisnis dan UMKM.</p></details><details><summary>Bagaimana proses pengerjaannya?</summary><p>Dimulai dari diskusi kebutuhan, desain, pengerjaan dan revisi, lalu serah terima serta panduan.</p></details></div><a className="button service-cta" href="https://wa.me/[ISI: nomor WhatsApp]">Diskusikan kebutuhanmu</a></div></section>
      <section id="kontak" className="contact-section section-wrap" aria-labelledby="contact-title"><p className="eyebrow">Kontak</p><h2 id="contact-title">Punya ide? Mari bangun sesuatu bersama.</h2><div className="contact-links"><a href="https://wa.me/[ISI: nomor WhatsApp]">WhatsApp: [ISI: nomor WhatsApp]</a><a href="mailto:halo@ghogo.my.id">Email: halo@ghogo.my.id</a><a href="https://github.com/rezapratickaa" target="_blank" rel="noreferrer">GitHub: github.com/rezapratickaa</a></div><a className="button button-primary" href="https://wa.me/[ISI: nomor WhatsApp]">Hubungi via WhatsApp</a></section>
    </main>
  </div>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
