import { Phone, MapPin, CalendarCheck, Building2 } from 'lucide-react';
import { COMPANY } from '@/constants/company';

const partnerLabels = ['Apple Service & Support', 'Repair', 'Replace', 'Upgrade', 'Information Technology', 'Customer First'];

export function PartnerLogos() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-site">
        <p className="reveal text-center text-xs font-semibold uppercase tracking-[0.2em] text-navy-400">
          Apple Service & Support · Repair · Replace · Upgrade
        </p>
        <div className="reveal mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-6">
            {[...partnerLabels, ...partnerLabels].map((label, i) => (
              <div
                key={`${label}-${i}`}
                className="flex h-16 items-center gap-3 whitespace-nowrap rounded-xl border border-navy-100 bg-white px-8 shadow-sm"
              >
                <Building2 className="h-5 w-5 text-navy-300" />
                <span className="text-sm font-bold text-navy-600">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section id="lien-he" className="pb-14 sm:pb-20 lg:pb-28">
      <div className="container-site">
        <div className="reveal relative overflow-hidden rounded-3xl bg-navy-900 px-5 py-12 text-center sm:px-14 sm:py-14 lg:py-20">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                'radial-gradient(circle at 15% 20%, rgba(11,108,255,0.4) 0%, transparent 45%), radial-gradient(circle at 85% 80%, rgba(20,184,166,0.3) 0%, transparent 45%)',
            }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Sẵn sàng phục vụ thiết bị của bạn
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-navy-300">
              Gọi {COMPANY.phone} để được tư vấn ngay, hoặc để lại thông tin — đội ngũ V-HIGH TECH sẽ phản hồi trong vòng 30 phút trong giờ làm việc.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={COMPANY.phoneHref} className="btn-primary w-full !px-8 sm:w-auto">
                <Phone className="h-4 w-4" />
                Gọi {COMPANY.phone}
              </a>
              <a href="#dat-lich" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-navy-600 bg-navy-800/60 px-8 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-accent-400 sm:w-auto">
                <CalendarCheck className="h-4 w-4" />
                Đặt lịch sửa chữa
              </a>
            </div>
            <p className="mt-8 inline-flex items-center gap-2 text-xs text-navy-400">
              <MapPin className="h-3.5 w-3.5 text-accent-400" />
              {COMPANY.address} — mở cửa {COMPANY.hours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
