export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-extrabold">Kontak & Konsultasi</h1>
      <p className="mt-2 text-slate-600">Isi formulir berikut atau chat WhatsApp. Kami balas 09.00–21.00 WIB.</p>
      <form
        action="https://formspree.io/f/yourFormId" // TODO: ganti dengan Formspree ID-mu
        method="POST"
        className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-4">
          <div>
            <label className="text-sm font-medium text-slate-700">Nama</label>
            <input name="name" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200" placeholder="Nama Anda" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Email</label>
            <input name="email" type="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200" placeholder="email@domain.com" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">WhatsApp</label>
            <input name="whatsapp" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200" placeholder="08xxxxxxxxxx" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">Pesan</label>
            <textarea name="message" rows={5} required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200" placeholder="Ceritakan kebutuhan & deadline."></textarea>
          </div>
          <button type="submit" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
            Kirim
          </button>
        </div>
      </form>
      <div className="mt-6 text-sm text-slate-600">
        Alternatif:{" "}
        <a className="text-blue-700 underline" href="mailto:hello@kreasiku.tech">
          hello@kreasiku.tech
        </a>{" "}
        •
        <a className="text-blue-700 underline" href="https://wa.me/6281234567890">
          {" "}
          WhatsApp
        </a>
      </div>
    </main>
  );
}
