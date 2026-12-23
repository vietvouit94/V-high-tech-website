import { Users, History, Handshake } from 'lucide-react';
import { COMPANY } from '@/constants/company';

const points = [
  {
    icon: History,
    title: 'Hành trình từ 2016',
    desc: `${COMPANY.name} hoạt động từ năm 2016, tập trung vào dịch vụ Apple Service & Support với tinh thần Repair – Replace – Upgrade.`,
  },
  {
    icon: Users,
    title: '7 kỹ thuật viên lành nghề',
    desc: 'Đội ngũ 7 kỹ thuật viên lành nghề, phục vụ các thiết bị MacBook, iPhone, iPad, Apple Watch và AirPods.',
  },
  {
    icon: Handshake,
    title: 'Đối tác dài hạn của trường học & doanh nghiệp',
    desc: `Trụ sở tại ${COMPANY.shortAddress}, sẵn sàng tư vấn dịch vụ Apple và giải pháp thiết bị công nghệ cho tổ chức, doanh nghiệp.`
  },
];

export default function AboutSection() {
  return (
    <section id="ve-chung-toi" className="bg-white py-14 sm:py-20 lg:py-28">
      <div className="container-site">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label">Về chúng tôi</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Tay nghề cao — Minh bạch — Đồng hành dài hạn
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-500">
            {COMPANY.name} hoạt động từ năm 2016 với dịch vụ Apple Service & Support và giải pháp công nghệ cho giáo dục, doanh nghiệp. Thông tin doanh nghiệp: {COMPANY.legalName}.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-8 md:grid-cols-3">
          {points.map((p, i) => (
            <div
              key={p.title}
              className="reveal rounded-2xl border border-navy-100 bg-gradient-to-b from-navy-50/60 to-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-600 text-white">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-bold text-navy-900">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-500">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
