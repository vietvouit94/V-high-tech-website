import { MapPin, School, Building2, Laptop, Projector } from 'lucide-react';
import { COMPANY } from '@/constants/company';

const serviceAreas = [
  {
    icon: Laptop,
    title: 'Apple Service & Support',
    desc: 'Hỗ trợ MacBook, iPhone, iPad, Apple Watch và AirPods với các dịch vụ Repair – Replace – Upgrade.',
    tag: 'Apple',
  },
  {
    icon: Projector,
    title: 'Giải pháp trình chiếu',
    desc: 'Tư vấn thiết bị trình chiếu và công nghệ phù hợp cho trường học, cơ sở giáo dục và doanh nghiệp.',
    tag: 'Công nghệ',
  },
  {
    icon: School,
    title: 'Thiết bị cho giáo dục',
    desc: 'Cung cấp laptop, máy tính, máy tính bảng, màn hình tương tác và hạ tầng CNTT theo nhu cầu tổ chức.',
    tag: 'Giáo dục',
  },
  {
    icon: Building2,
    title: 'Thiết bị cho doanh nghiệp',
    desc: 'Đồng hành tư vấn và cung cấp thiết bị công nghệ cho văn phòng, trung tâm đào tạo và doanh nghiệp.',
    tag: 'Doanh nghiệp',
  },
];

export default function ProjectsSection() {
  return (
    <section className="py-14 sm:py-20 lg:py-28">
      <div className="container-site">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label">Khu vực phục vụ</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Từ dịch vụ Apple đến giải pháp công nghệ
          </h2>
          <p className="mt-4 text-base text-navy-500">
            {COMPANY.name} tập trung phục vụ khách hàng cá nhân, trường học, cơ sở giáo dục và doanh nghiệp tại TP. Hồ Chí Minh.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 sm:grid-cols-2">
          {serviceAreas.map((area, i) => (
            <div
              key={area.title}
              className="reveal group rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                  <area.icon className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-500">{area.tag}</span>
              </div>
              <h3 className="mt-5 text-base font-bold text-navy-900">{area.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-500">{area.desc}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-navy-400">
                <MapPin className="h-3.5 w-3.5 text-teal-500" />
                {COMPANY.shortAddress}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
