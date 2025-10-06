"use client";

import { Menu, X, ArrowRight, Check, Sparkles, Zap, Shield, Rocket } from "lucide-react";
import { useState } from "react";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#pricing", label: "Pricing" },
    { href: "#process", label: "Process" },
    { href: "#about", label: "About" },
  ];

  const services = [
    {
      icon: Sparkles,
      title: "Company Website",
      desc: "Landing page, company profile, blog, SEO lokal, WhatsApp CTA.",
      points: ["Next.js + Tailwind", "SEO lokal & performa cepat", "Deploy Vercel"],
    },
    {
      icon: Zap,
      title: "Custom Web App",
      desc: "Booking, katalog, dashboard admin, integrasi pembayaran.",
      points: ["Arsitektur modular", "Auth & role", "Analytics & logs"],
    },
    {
      icon: Shield,
      title: "Desa/UMKM Digital",
      desc: "Portal desa, direktori UMKM, event komunitas, formulir layanan.",
      points: ["Konten mudah dikelola", "Ramah mobile", "Dokumentasi singkat"],
    },
    {
      icon: Rocket,
      title: "Consulting & Revamp",
      desc: "Audit UX/UI, kecepatan, migrasi hosting & domain.",
      points: ["Audit teknis 20+ poin", "Performa & keamanan", "Roadmap eksekusi"],
    },
  ];

  const portfolio = [
    { title: "Nengndi Apps", tag: "Tourism • Pasuruan", desc: "Panduan & rencana perjalanan lokal, CTA booking cepat." },
    { title: "Desa Digital Demo", tag: "Public Sector • Template", desc: "Profil desa, berita, potensi, dan layanan online." },
    { title: "UMKM Catalog", tag: "Commerce • Template", desc: "Katalog produk sederhana dengan WhatsApp checkout." },
    { title: "Event Portal", tag: "Community • Demo", desc: "Direktori event dengan kategori & peta lokasi." },
  ];

  const tiers = [
    {
      name: "Starter",
      price: "699K",
      features: ["Landing page 1–3 section", "Form kontak/WA CTA", "Deploy Vercel + 1 revisi"],
      cta: "Order Starter",
    },
    {
      name: "Business",
      price: "1.9 Juta",
      features: ["5–7 halaman + blog", "SEO lokal dasar", "Dashboard konten + 2 revisi"],
      cta: "Order Business",
      popular: true,
    },
    {
      name: "Pro",
      price: "4.9 Juta",
      features: ["Fitur khusus (booking/katalog)", "Integrasi pembayaran opsional", "Dokumentasi + 3 revisi"],
      cta: "Order Pro",
    },
  ];

  const steps = [
    { n: "01", title: "Discover", desc: "Call 15–30 menit untuk memahami tujuan & referensi." },
    { n: "02", title: "Design", desc: "Wireframe cepat + style guide (warna, tipografi, komponen)." },
    { n: "03", title: "Build", desc: "Implement Next.js + Tailwind, konten & integrasi yang dibutuhkan." },
    { n: "04", title: "Ship & Scale", desc: "Deploy ke Vercel, dokumentasi, & rencana berikutnya." },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-3 transition-opacity hover:opacity-80">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/30" />
              <span className="text-base font-semibold tracking-tight">Kreasiku Techmedia</span>
            </a>

            <nav className="hidden gap-8 lg:flex">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <a href="#pricing" className="group hidden rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition-all hover:shadow-xl hover:shadow-slate-900/40 lg:block">
                Konsultasi Gratis
                <ArrowRight className="ml-2 inline-block h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 lg:hidden">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200/60 bg-white lg:hidden">
            <nav className="mx-auto max-w-7xl space-y-1 px-6 py-4">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)} className="block rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900">
                  {item.label}
                </a>
              ))}
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block rounded-lg bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white">
                Konsultasi Gratis
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),rgba(255,255,255,0))]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700">
              <Sparkles className="h-4 w-4" />
              #1 Solusi Digital dari Pasuruan
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              Transformasi <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">Ide Anda</span> Menjadi Produk Digital.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600 sm:text-xl">Solusi Digital untuk UMKM, desa, dan komunitas. Cepat, rapi, transparan, siap deploy tanpa ribet.</p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#pricing"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-slate-900/30 transition-all hover:shadow-2xl hover:shadow-slate-900/40 sm:w-auto"
              >
                Mulai Konsultasi
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#portfolio"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-900 transition-all hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
              >
                Lihat Portfolio
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Modern Framework
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Easy Deploy
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                SEO Optimized
              </span>
            </div>
          </div>

          <div className="relative mx-auto mt-16 max-w-5xl">
            <div className="absolute -inset-x-20 -inset-y-10 -z-10 bg-gradient-to-r from-blue-100 via-cyan-100 to-blue-100 opacity-50 blur-3xl" />
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
              <div className="grid grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-4 transition-all hover:scale-105">
                    <div className="h-full w-full rounded-xl bg-white shadow-sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Layanan Kami</h2>
            <p className="mt-4 text-lg text-slate-600">Transparan, fokus pada hasil, dan mudah di-maintain</p>
          </div>

          <div className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div key={service.title} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />

                <service.icon className="h-12 w-12 text-blue-600" />
                <h3 className="mt-6 text-xl font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.desc}</p>

                <ul className="mt-6 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className="bg-slate-50 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Portfolio</h2>
            <p className="mt-4 text-lg text-slate-600">Produk nyata & demo yang siap dikembangkan sesuai kebutuhan</p>
          </div>

          <div className="mx-auto mt-16 grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {portfolio.map((project, index) => (
              <div key={project.title} className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl">
                <div className="aspect-[4/3] bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-50 p-6">
                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white/80 backdrop-blur-sm">
                    <span className="text-6xl font-bold text-slate-300">{index + 1}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold text-blue-600">{project.tag}</div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Paket & Harga</h2>
            <p className="mt-4 text-lg text-slate-600">Harga transparan sesuai kebutuhan. Maintenance opsional tersedia</p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-3">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative overflow-hidden rounded-3xl border bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl ${tier.popular ? "border-blue-600 shadow-blue-100" : "border-slate-200"}`}
              >
                {tier.popular && (
                  <div className="absolute right-6 top-6">
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                      <Sparkles className="h-3 w-3" />
                      Popular
                    </span>
                  </div>
                )}

                <div className="text-sm font-semibold uppercase tracking-wider text-slate-500">{tier.name}</div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">Rp {tier.price}</span>
                </div>

                <ul className="mt-8 space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#pricing"
                  className={`mt-8 block w-full rounded-full py-3 text-center text-sm font-semibold transition-all ${
                    tier.popular ? "bg-slate-900 text-white shadow-lg shadow-slate-900/30 hover:shadow-xl hover:shadow-slate-900/40" : "border border-slate-300 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-600">Maintenance: Rp 150–300K/bulan (backup, update, minor fix)</p>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="bg-slate-50 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">Proses Kerja</h2>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.n} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 transition-all hover:-translate-y-2 hover:shadow-xl">
                <div className="absolute -right-4 -top-4 text-8xl font-bold text-slate-50 transition-all group-hover:text-blue-50">{step.n}</div>

                <div className="relative">
                  <div className="text-sm font-semibold text-blue-600">{step.n}</div>
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-5xl items-center gap-16 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Tentang Kami</h2>
              <p className="mt-6 text-base leading-relaxed text-slate-700">
                CV. Kreasiku Techmedia adalah software house dari Pasuruan yang membangun solusi digital untuk UMKM, Desa, dan Komunitas. Kami lahir dari proyek nyata seperti{" "}
                <strong className="font-semibold text-slate-900">Nengndi Apps</strong> dan terus berkembang menjadi studio pengembangan web/app yang cepat, rapi, dan berorientasi hasil.
              </p>

              <ul className="mt-8 space-y-4">
                {["Fokus lokal, standar profesional", "Komunikasi jelas & timeline realistis", "Dokumentasi & handoff yang rapi"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                      <Check className="h-4 w-4 text-green-600" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 -z-10 bg-gradient-to-r from-blue-100 to-cyan-100 opacity-50 blur-3xl" />
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
                <div className="text-sm font-semibold text-slate-900">Tech Stack</div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {["Next.js • React", "Tailwind CSS", "Vercel Deploy", "Firebase/Supabase"].map((tech) => (
                    <div key={tech} className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4 text-center text-sm font-medium text-slate-700 shadow-sm transition-all hover:shadow-md">
                      {tech}
                    </div>
                  ))}
                </div>

                <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-8 text-white shadow-lg shadow-blue-500/50">
                  <div className="text-xs font-semibold uppercase tracking-wider opacity-90">Tagline</div>
                  <div className="mt-2 text-xl font-bold leading-tight">#1 Solusi Digital dari Pasuruan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/30" />
                <span className="text-base font-semibold text-slate-900">Kreasiku Techmedia</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">#1 Solusi Digital dari Pasuruan. Kami membangun web & app yang benar-benar dipakai.</p>
            </div>

            <div>
              <div className="text-sm font-semibold text-slate-900">Layanan</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="transition-colors hover:text-slate-900">Company Website</li>
                <li className="transition-colors hover:text-slate-900">Custom Web App</li>
                <li className="transition-colors hover:text-slate-900">Desa/UMKM Digital</li>
                <li className="transition-colors hover:text-slate-900">Consulting & Revamp</li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-slate-900">Perusahaan</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>
                  <a href="#about" className="transition-colors hover:text-slate-900">
                    Tentang
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="transition-colors hover:text-slate-900">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-slate-900">
                    Harga
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-sm font-semibold text-slate-900">Kontak</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>Pasuruan, Jawa Timur</li>
                <li>hello@kreasiku.tech</li>
                <li>08xx-xxxx-xxxx</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} CV. Kreasiku Techmedia. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

export default App;
