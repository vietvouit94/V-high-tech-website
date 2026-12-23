import { Smartphone, GraduationCap, ArrowRight } from 'lucide-react';
import { COMPANY } from '@/constants/company';

const heroImg =
  'https://images.pexels.com/photos/12741856/pexels-photo-12741856.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-50 via-white to-white pt-24 sm:pt-28 lg:pt-40">
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 10%, rgba(11,108,255,0.08) 0%, transparent 45%), radial-gradient(circle at 10% 60%, rgba(20,184,166,0.06) 0%, transparent 40%)',
        }}
      />
      <div className="container-site grid items-center gap-10 pb-20 sm:gap-14 sm:pb-16 lg:grid-cols-2 lg:pb-24">
        <div>
          <div className="reveal is-visible inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-4 py-1.5 text-xs font-semibold text-accent-700">
            Hoạt động từ 2016 — hơn 9 năm kinh nghiệm
          </div>
          <h1 className="reveal is-visible mt-5 max-w-2xl text-3xl font-extrabold leading-[1.18] tracking-tight text-navy-900 sm:mt-6 sm:text-5xl lg:text-6xl">
            <span className="text-navy-900">{COMPANY.name}</span> —{' '}
            <span className="bg-gradient-to-r from-[#8f3d08] to-[#d47c28] bg-clip-text text-transparent">
              Apple Service & Support
            </span>
          </h1>
          <p className="reveal is-visible mt-5 max-w-xl text-[15px] leading-7 text-navy-500 sm:mt-6 sm:text-lg sm:leading-relaxed">
            {COMPANY.name} cung cấp dịch vụ <strong className="font-semibold text-navy-700">Repair – Replace – Upgrade</strong> cho MacBook, iPhone, iPad, Apple Watch và AirPods; đồng thời cung cấp <strong className="font-semibold text-navy-700">giải pháp công nghệ</strong> cho trường học, cơ sở giáo dục và doanh nghiệp.
          </p>
          <div className="reveal is-visible mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <a href="#dich-vu" className="btn-primary !px-8 !py-3.5 text-base">
              <Smartphone className="h-5 w-5" />
              Khám phá dịch vụ Apple
            </a>
            <a href="#thiet-bi-giao-duc" className="btn-secondary !px-8 !py-3.5 text-base">
              <GraduationCap className="h-5 w-5" />
              Giải pháp công nghệ giáo dục
            </a>
          </div>
          <div className="reveal is-visible mt-8 flex flex-col items-start gap-3 text-sm font-medium text-navy-600 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
            <span className="inline-flex items-center gap-2">
              <ArrowRight className="h-4 w-4 text-teal-500" />
              Bảo hành rõ ràng bằng phiếu
            </span>
            <span className="inline-flex items-center gap-2">
              <ArrowRight className="h-4 w-4 text-teal-500" />
              Linh kiện chính hãng
            </span>
          </div>
        </div>

        <div className="reveal is-visible relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-accent-100 to-teal-400/20 blur-2xl" />
          <img
            src={heroImg}
            alt={`${COMPANY.name} sửa chữa và thay thế linh kiện thiết bị Apple`}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card-hover sm:aspect-[4/3]"
          />
          <div className="absolute -bottom-5 left-4 right-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card-hover sm:left-auto sm:right-8 sm:p-4 sm:pr-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-navy-900">Reliable Service</p>
              <p className="text-xs leading-5 text-navy-400">Fast Turnaround · Customer First</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
