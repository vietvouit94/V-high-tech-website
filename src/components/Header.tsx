import { useEffect, useState } from 'react';
import { Clock, MapPin, Phone, Menu, X, ChevronDown } from 'lucide-react';
import { COMPANY } from '@/constants/company';

const isHome = window.location.pathname.replace(/\/+$/, '') === '' || window.location.pathname === '/';

const serviceLinks = [
  { label: 'Sửa chữa thiết bị Apple', href: isHome ? '#dich-vu' : '/#dich-vu' },
  { label: 'Quy trình & bảo hành', href: isHome ? '#quy-trinh' : '/#quy-trinh' },
  { label: 'Bảng giá tham chiếu', href: isHome ? '#dich-vu' : '/#dich-vu' },
];

const b2bLinks = [
  { label: 'Thiết bị cho trường học', href: '/education-solutions' },
  { label: 'Thiết bị cho doanh nghiệp', href: '/education-solutions' },
  { label: 'Giải pháp công nghệ giáo dục', href: '/education-solutions' },
];

const contactHref = isHome ? '#lien-he' : '/#lien-he';
const quoteHref = isHome ? '#lien-he' : '/education-solutions#form-tu-van';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top bar */}
      <div className="hidden bg-navy-900 text-navy-100 lg:block">
        <div className="container-site flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-accent-400" />
              {COMPANY.hours}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent-400" />
              {COMPANY.shortAddress}
            </span>
          </div>
          <a href={COMPANY.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-accent-300">
            <Phone className="h-3.5 w-3.5 text-accent-400" />
            Hotline: {COMPANY.phone}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`transition-all duration-300 ${
          scrolled ? 'bg-white/95 shadow-card backdrop-blur-md' : 'bg-white'
        }`}
      >
        <div className="container-site flex h-16 items-center justify-between lg:h-20">
          <a href="/" className="flex items-center gap-2.5" aria-label={COMPANY.name}>
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#8f3d08] font-extrabold text-lg text-white shadow-sm">
              V
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#e28b35]" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-navy-900 sm:text-lg">{COMPANY.name}</span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-navy-400 sm:block">
                {COMPANY.descriptor}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            <a href="/" className="rounded-lg px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-accent-50 hover:text-accent-700">
              Trang chủ
            </a>
            <a href={isHome ? '#ve-chung-toi' : '/#ve-chung-toi'} className="rounded-lg px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-accent-50 hover:text-accent-700">
              Giới thiệu
            </a>

            {[
              { name: 'Dịch vụ', links: serviceLinks },
              { name: 'Giải pháp B2B', links: b2bLinks },
            ].map((menu) => (
              <div
                key={menu.name}
                className="relative"
                onMouseEnter={() => setOpenDropdown(menu.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="inline-flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-accent-50 hover:text-accent-700">
                  {menu.name}
                  <ChevronDown className={`h-4 w-4 transition-transform ${openDropdown === menu.name ? 'rotate-180' : ''}`} />
                </button>
                <div
                  className={`absolute left-0 top-full w-64 pt-2 transition-all duration-200 ${
                    openDropdown === menu.name ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-1'
                  }`}
                >
                  <div className="overflow-hidden rounded-xl border border-navy-100 bg-white p-2 shadow-card">
                    {menu.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="block rounded-lg px-4 py-2.5 text-sm font-medium text-navy-700 transition-colors hover:bg-accent-50 hover:text-accent-700"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <a href={contactHref} className="rounded-lg px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-accent-50 hover:text-accent-700">
              Liên hệ
            </a>
            <a href={quoteHref} className="btn-primary !px-5 !py-2.5">
              Yêu cầu báo giá
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={COMPANY.phoneHref}
              aria-label={`Gọi ${COMPANY.phone}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-200 text-navy-800 transition-colors hover:border-accent-300 hover:text-accent-700 md:hidden"
            >
              <Phone className="h-5 w-5" />
            </a>
            <a
              href={COMPANY.phoneHref}
              className="hidden items-center gap-2 rounded-xl border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:border-accent-300 hover:text-accent-700 md:inline-flex"
            >
              <Phone className="h-4 w-4" />
              {COMPANY.phone}
            </a>
            <a href={quoteHref} className="btn-primary hidden !px-5 !py-2.5 md:inline-flex">
              Yêu cầu báo giá
            </a>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy-200 text-navy-800 lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-y-auto border-t border-navy-100 bg-white shadow-card transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[calc(100vh-4rem)]' : 'max-h-0 overflow-hidden'
        }`}
      >
        <nav className="container-site flex flex-col gap-1 py-4">
          <a href="/" onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-accent-50">
            Trang chủ
          </a>
          <a href={isHome ? '#ve-chung-toi' : '/#ve-chung-toi'} onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-accent-50">
            Giới thiệu
          </a>
          <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-navy-400">Dịch vụ</p>
          {serviceLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-2.5 text-sm font-medium text-navy-700 hover:bg-accent-50">
              {link.label}
            </a>
          ))}
          <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-navy-400">Giải pháp B2B</p>
          {b2bLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-2.5 text-sm font-medium text-navy-700 hover:bg-accent-50">
              {link.label}
            </a>
          ))}
          <a href={contactHref} onClick={() => setMobileOpen(false)} className="rounded-lg px-4 py-3 text-sm font-semibold text-navy-800 hover:bg-accent-50">
            Liên hệ
          </a>
          <div className="mt-3 flex flex-col gap-3 border-t border-navy-100 pt-4">
            <a href={COMPANY.phoneHref} className="btn-secondary">
              <Phone className="h-4 w-4" />
              Gọi {COMPANY.phone}
            </a>
            <a href={quoteHref} onClick={() => setMobileOpen(false)} className="btn-primary">
              Yêu cầu báo giá
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
