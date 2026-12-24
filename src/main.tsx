import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const projectFeatures = [
  'Transaksi tunai, kasbon, dan pembayaran campuran.',
  'Manajemen stok barang.',
  'Kasbon dan cicilan pelanggan.',
  'Laporan harian melalui WhatsApp.',
  'Mode demo tanpa login.',
]

function App() {
  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#beranda" aria-label="GHOGO, kembali ke beranda">GHOGO<span>.</span></a>
        <nav className="nav-links" aria-label="Navigasi utama">
          <a href="#beranda">Beranda</a>
          <a href="#project">Project</a>
          <a href="#keahlian">Keahlian</a>
          <a href="#tentang">Tentang</a>
          <a href="#jasa">Jasa</a>
          <a href="#kontak">Kontak</a>
        </nav>
        <a className="nav-cta" href="https://wa.me/[ISI: nomor WhatsApp]">WhatsApp</a>
      </header>

      <main>
        <section id="beranda" className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Mahasiswa Informatika Polije</p>
            <h1 id="hero-title">Moch. Reza Practika</h1>
            <p className="hero-role">Ghogo, developer yang membangun aplikasi web untuk masalah nyata UMKM.</p>
            <p className="hero-description">Berfokus pada pengembangan aplikasi web yang membantu bisnis dan UMKM bekerja lebih efektif melalui teknologi.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#project">Lihat project</a>
              <a className="button button-outline" href="https://wa.me/[ISI: nomor WhatsApp]">Hubungi via WhatsApp</a>
            </div>
            <a className="github-link" href="https://github.com/rezapratickaa" target="_blank" rel="noreferrer">GitHub / rezapratickaa</a>
          </div>
          <div className="lanyard-stage" aria-label="Kartu identitas Reza Practika">
            <div className="lanyard-line" aria-hidden="true"></div>
            <div className="identity-card">
              <div className="card-topline"><span>GHOGO.</span><span>RP / 01</span></div>
              <div className="portrait-placeholder" role="img" aria-label="Placeholder foto Reza Practika dengan inisial RP">RP</div>
              <div className="card-bottomline"><strong>Reza Practika</strong><span>Informatika / Polije</span></div>
            </div>
            <p className="lanyard-note">[ISI: foto profil untuk Lanyard]</p>
          </div>
        </section>

        <section id="project" className="featured-project section-wrap" aria-labelledby="project-title">
          <div className="section-heading"><p className="eyebrow">Project unggulan</p><h2 id="project-title">KasirWarung</h2></div>
          <div className="project-grid">
            <div className="project-preview" role="img" aria-label="Placeholder screenshot KasirWarung">[ISI: screenshot KasirWarung]</div>
            <div className="project-detail">
              <div className="status">Live, MVP selesai</div>
              <p className="project-description">Aplikasi POS untuk membantu warung kelontong mengelola transaksi penjualan, stok barang, dan kasbon pelanggan.</p>
              <ul className="feature-list">{projectFeatures.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <div className="tech-list" aria-label="Teknologi KasirWarung">{['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Firebase', 'PostgreSQL'].map((tech) => <span key={tech}>{tech}</span>)}</div>
              <a className="button button-primary" href="https://kasirwarung.ai.studio" target="_blank" rel="noreferrer">Coba demo</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
