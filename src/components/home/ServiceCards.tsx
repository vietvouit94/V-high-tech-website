import { Wrench, GraduationCap, CheckCircle2, ArrowRight } from 'lucide-react';

const domains = [
  {
    icon: Wrench,
    tag: 'Lĩnh vực 1',
    title: 'Apple Services & Repair',
    desc: 'Sửa chữa và thay thế linh kiện thiết bị Apple — iPhone, MacBook, iPad, Apple Watch — với linh kiện chính hãng, quy trình chuẩn kỹ thuật và bảo hành bằng phiếu rõ ràng.',
    points: ['Chẩn đoán miễn phí, báo giá trước khi sửa', 'Linh kiện chính hãng, nguồn gốc minh bạch', 'Đội ngũ 7 kỹ thuật viên lành nghề'],
    img: 'https://images.pexels.com/photos/38264265/pexels-photo-38264265.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Kỹ thuật viên sửa chữa thiết bị điện tử',
    cta: { label: 'Khám phá dịch vụ Apple', href: '#dich-vu' },
  },
  {
    icon: GraduationCap,
    tag: 'Lĩnh vực 2',
    title: 'Education Technology Solutions',
    desc: 'Kinh doanh và cung cấp thiết bị công nghệ cho trường học, cơ sở giáo dục và doanh nghiệp — từ phòng máy học tập đến hệ thống thiết bị cho đội ngũ nhân sự.',
    points: ['Báo giá nhanh theo số lượng', 'Tư vấn giải pháp & triển khai trọn gói', 'Hỗ trợ kỹ thuật dài hạn sau lắp đặt'],
    img: 'https://images.pexels.com/photos/7742816/pexels-photo-7742816.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Học sinh sử dụng máy tính trong lớp học',
    cta: { label: 'Xem giải pháp giáo dục', href: '#thiet-bi-giao-duc' },
  },
];

export default function ServiceCards() {
  return (
    <section id="hai-linh-vuc" className="py-14 sm:py-20 lg:py-28">
      <div className="container-site">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label">Hai lĩnh vực kinh doanh</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Một chuẩn chất lượng cho mọi khách hàng
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-500">
            Từ chiếc iPhone của bạn đến cả hệ thống thiết bị của một ngôi trường — chúng tôi phục vụ với cùng sự tận tâm và chuyên môn.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-2">
          {domains.map((d, i) => (
            <div
              key={d.title}
              className="reveal group overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:shadow-card-hover"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative h-48 overflow-hidden sm:h-64">
                <img
                  src={d.img}
                  alt={d.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-navy-900 shadow-sm">
                  <d.icon className="h-3.5 w-3.5 text-accent-600" />
                  {d.tag}
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-navy-900">{d.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">{d.desc}</p>
                <ul className="mt-5 space-y-3">
                  {d.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-navy-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a href={d.cta.href} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-accent-700 transition-all hover:gap-3 hover:text-accent-800">
                  {d.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
