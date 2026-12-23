import { Clock, MapPin, Phone, Youtube } from 'lucide-react';
import { COMPANY } from '@/constants/company';

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-200">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="relative h-32 w-48 overflow-hidden rounded-2xl bg-white">
            <img
              src={COMPANY.signatureImage}
              alt={`${COMPANY.name} — ${COMPANY.descriptor}`}
              className="absolute left-0 top-[-10px] max-w-none"
              style={{ width: '480px' }}
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-navy-300">
            {COMPANY.name} — {COMPANY.descriptor}. Apple Service & Support: Repair – Replace – Upgrade.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={COMPANY.phoneHref} aria-label="Gọi V-HIGH TECH" className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 transition-colors hover:bg-accent-600 hover:text-white">
              <Phone className="h-4 w-4" />
            </a>
            <a href={COMPANY.phoneHref} aria-label="Liên hệ V-HIGH TECH" className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-xs font-bold transition-colors hover:bg-accent-600 hover:text-white">
              Z
            </a>
            <a href={COMPANY.phoneHref} aria-label="Tư vấn V-HIGH TECH" className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 transition-colors hover:bg-accent-600 hover:text-white">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Dịch vụ Apple</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li><a href="#dich-vu" className="transition-colors hover:text-accent-400">Sửa chữa MacBook</a></li>
            <li><a href="#dich-vu" className="transition-colors hover:text-accent-400">Sửa chữa iPhone</a></li>
            <li><a href="#dich-vu" className="transition-colors hover:text-accent-400">Sửa chữa iPad</a></li>
            <li><a href="#dich-vu" className="transition-colors hover:text-accent-400">Sửa Apple Watch & AirPods</a></li>
            <li><a href="#quy-trinh" className="transition-colors hover:text-accent-400">Quy trình & bảo hành</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Giải pháp công nghệ</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li><a href="/education-solutions" className="transition-colors hover:text-accent-400">Thiết bị giáo dục</a></li>
            <li><a href="/education-solutions" className="transition-colors hover:text-accent-400">Thiết bị cho doanh nghiệp</a></li>
            <li><a href="/education-solutions#form-tu-van" className="transition-colors hover:text-accent-400">Yêu cầu báo giá</a></li>
            <li><a href="#ve-chung-toi" className="transition-colors hover:text-accent-400">Về {COMPANY.name}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-white">Liên hệ</h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              {COMPANY.address}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              <a href={COMPANY.phoneHref} className="transition-colors hover:text-accent-400">Hotline: {COMPANY.phone}</a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
              {COMPANY.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-navy-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. Bảo lưu mọi quyền.</p>
          <p>{COMPANY.legalName}</p>
        </div>
      </div>
    </footer>
  );
}
