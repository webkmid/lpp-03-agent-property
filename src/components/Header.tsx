// src/components/Header.tsx
const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#property", label: "Properties" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

export const Header = () => (
  <header className="fixed top-4 left-4 right-4 z-50 rounded-xl bg-white/70 backdrop-blur-lg border border-slate-900/5 shadow-[0_8px_30px_rgba(16,24,40,0.08)]">
    <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      <a href="#" className="flex items-center gap-3">
        <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-accent to-accent-2 text-slate-900 font-extrabold">LE</div>
        <div>
          <div className="font-extrabold text-sm tracking-tight">LuxEstate</div>
          <div className="text-xs text-muted">Premium Property Agency</div>
        </div>
      </a>
      <nav className="hidden lg:flex items-center gap-6">
        {navLinks.map(link => <a key={link.href} href={link.href} className="text-sm text-muted hover:text-gray-900">{link.label}</a>)}
      </nav>
      <div className="flex items-center gap-3">
        <a href="#contact" className="hidden sm:block py-2.5 px-4 rounded-xl bg-gradient-to-r from-accent to-accent-2 text-slate-900 font-bold shadow-lg">Konsultasi</a>
      </div>
    </div>
  </header>
);