import { Laptop, MonitorSmartphone, Projector, Network, Quote, CheckCircle2, ArrowRight, Users, School, Building2, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';

const bannerImg =
  'https://images.pexels.com/photos/7742816/pexels-photo-7742816.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const categories = [
  {
    icon: Laptop,
    title: 'Laptop & Máy tính',
    img: 'https://images.pexels.com/photos/7658310/pexels-photo-7658310.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Hàng loạt laptop trên bàn làm việc hiện đại',
    desc: 'Máy tính xách tay, máy tính bàn dành cho phòng máy học, phòng lab và đội ngũ nhân viên — cấu hình tư vấn theo từng mục đích sử dụng.',
    items: ['Laptop cho học sinh, sinh viên và giáo viên', 'Máy tính bàn cho phòng máy, phòng lab', 'Máy trạm đồ họa, thiết kế, lập trình'],
  },
  {
    icon: MonitorSmartphone,
    title: 'Máy tính bảng & Thiết bị di động',
    img: 'https://images.pexels.com/photos/999290/pexels-photo-999290.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Các thiết bị tablet được sắp xếp gọn trong kệ sạc',
    desc: 'Tablet học tập kèm xe đẩy sạc đồng loạt, phù hợp mô hình một học sinh một thiết bị và các lớp học tương tác.',
    items: ['Tablet cho lớp học số, trung tâm đào tạo', 'Xe đẩy sạc, tủ sạc đồng loạt nhiều thiết bị', 'Phụ kiện: bút cảm ứng, bàn phím, bao bảo vệ'],
  },
  {
    icon: MonitorSmartphone,
    title: 'Màn hình tương tác',
    img: 'https://images.pexels.com/photos/7989081/pexels-photo-7989081.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Người thuyết trình trên màn hình tương tác thông minh',
    desc: 'Màn hình tương tác thông minh thay thế bảng đen truyền thống — viết, chạm, trình chiếu và chia sẻ nội dung trực tiếp trên màn hình.',
    items: ['Màn hình tương tác cho lớp học, hội đồng', 'Bảng thông minh kết nối máy chiếu, máy tính', 'Hệ thống chia sẻ nội dung không dây'],
  },
  {
    icon: Projector,
    title: 'Máy chiếu & Thiết bị trình chiếu',
    img: 'https://images.pexels.com/photos/18306899/pexels-photo-18306899.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Phòng hội nghị hiện đại với máy chiếu và màn hình',
    desc: 'Giải pháp trình chiếu cho giảng đường, hội trường và phòng họp — từ máy chiếu độ sáng cao đến màn hình lớn chuyên dụng.',
    items: ['Máy chiếu cho giảng đường, hội trường', 'Màn trình chiếu, thiết bị treo lắp chuyên dụng', 'Âm thanh, micro cho phòng học và hội trường'],
  },
  {
    icon: Network,
    title: 'Thiết bị mạng & Hạ tầng CNTT',
    img: 'https://images.pexels.com/photos/4682189/pexels-photo-4682189.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Hệ thống dây mạng và switch trong tủ hỗn hợp',
    desc: 'Hạ tầng mạng và tủ rack làm nền cho toàn bộ hệ thống công nghệ — thi công gọn gàng, tư liệu bàn giao đầy đủ.',
    items: ['Switch, router, Wi-Fi phủ sóng toàn trường/văn phòng', 'Tủ rack, dây cáp, hệ thống thi công chuẩn kỹ thuật', 'Camera giám sát, kiểm soát ra vào'],
  },
];

const audiences = [
  { icon: School, label: 'Trường học các cấp' },
  { icon: GraduationCap, label: 'Cơ sở giáo dục, trung tâm đào tạo' },
  { icon: Building2, label: 'Doanh nghiệp mọi quy mô' },
  { icon: Users, label: 'Đơn vị tổ chức sự kiện, đào tạo' },
];

export default function EducationSolutions() {
  useRevealOnScroll();
  const [quoteFor, setQuoteFor] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        {/* Banner */}
        <section className="relative overflow-hidden bg-navy-900 pt-24 sm:pt-28 lg:pt-36">
          <img
            src={bannerImg}
            alt="Học sinh học tập với máy tính trong lớp học hiện đại"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 via-navy-900/60 to-navy-900" />
          <div className="container-site relative py-14 text-center sm:py-16 lg:py-24">
            <span className="reveal is-visible inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-accent-600/20 px-4 py-1.5 text-xs font-semibold text-accent-300">
              <GraduationCap className="h-3.5 w-3.5" />
              Education Technology Solutions
            </span>
            <h1 className="reveal is-visible mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-[1.18] tracking-tight text-white sm:mt-6 sm:text-5xl">
              Giải pháp công nghệ cho giáo dục & doanh nghiệp
            </h1>
            <p className="reveal is-visible mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-navy-200 sm:text-lg sm:leading-relaxed">
              V-HIGH TECH cung cấp và triển khai trọn gói thiết bị công nghệ — từ phòng máy học tập đến hạ tầng mạng của cả tòa nhà. Cùng bạn từ khâu tư vấn, báo giá đến lắp đặt và bảo trì dài hạn.
            </p>
            <div className="reveal is-visible mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
              <a href="#nhom-thiet-bi" className="btn-primary !px-8 !py-3.5 text-base">
                Xem nhóm thiết bị
              </a>
              <a href="#form-tu-van" className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-500 bg-navy-800/60 px-8 py-3.5 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-accent-400">
                Nhận tư vấn miễn phí
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Audiences */}
        <section className="border-b border-navy-100 bg-white py-8 sm:py-10">
          <div className="container-site flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-10 sm:gap-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy-400">Khách hàng mục tiêu</p>
            {audiences.map((a) => (
              <span key={a.label} className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700">
                <a.icon className="h-4 w-4 text-accent-600" />
                {a.label}
              </span>
            ))}
          </div>
        </section>

        {/* Product categories */}
        <section id="nhom-thiet-bi" className="py-14 sm:py-20 lg:py-28">
          <div className="container-site">
            <div className="reveal mx-auto max-w-2xl text-center">
              <span className="section-label">Danh mục thiết bị</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                5 nhóm thiết bị cho mọi quy mô dự án
              </h2>
              <p className="mt-4 text-base text-navy-500">
                Chúng tôi không gắn giá niêm yết công khai — mỗi dự án được tư vấn và báo giá riêng theo số lượng và nhu cầu thực tế.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 md:grid-cols-2">
              {categories.map((c, i) => (
                <div
                  key={c.title}
                  className="reveal group flex flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:shadow-card-hover"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="relative h-48 overflow-hidden sm:h-52">
                    <img
                      src={c.img}
                      alt={c.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                        <c.icon className="h-5 w-5" />
                      </div>
                      <h3 className="min-w-0 pt-1 text-base font-bold leading-snug text-navy-900 sm:text-lg">{c.title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-navy-500">{c.desc}</p>
                    <ul className="mt-5 flex-1 space-y-2.5">
                      {c.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-navy-600">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => {
                        setQuoteFor(c.title);
                        document.getElementById('form-tu-van')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="btn-primary mt-7 w-full"
                    >
                      Yêu cầu báo giá — {c.title}
                    </button>
                  </div>
                </div>
              ))}

              {/* Why-us card fills 6th grid slot */}
              <div className="reveal flex flex-col justify-center rounded-3xl bg-navy-900 p-6 sm:p-8 lg:p-10">
                <Quote className="h-8 w-8 text-accent-400" />
                <h3 className="mt-5 text-xl font-bold text-white">Cam kết khi hợp tác cùng V-HIGH TECH</h3>
                <ul className="mt-6 space-y-4">
                  {[
                    'Tư vấn cấu hình phù hợp ngân sách, không bán quá nhu cầu',
                    'Báo giá minh bạch theo số lượng, hợp đồng rõ ràng',
                    'Lắp đặt chuẩn kỹ thuật, bàn giao tài liệu đầy đủ',
                    'Bảo trì, hỗ trợ kỹ thuật dài hạn sau triển khai',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-navy-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact form */}
        <section id="form-tu-van" className="scroll-mt-24 bg-navy-50 py-14 sm:py-20 lg:py-28">
          <div className="container-site">
            <div className="reveal mx-auto max-w-2xl text-center">
              <span className="section-label">Liên hệ tư vấn</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Nhận tư vấn & báo giá miễn phí
              </h2>
              <p className="mt-4 text-base text-navy-500">
                Để lại thông tin — đội ngũ tư vấn sẽ phản hồi trong vòng 30 phút trong giờ làm việc (8:00 – 19:00).
              </p>
            </div>
            <div className="reveal mx-auto mt-9 max-w-2xl rounded-3xl border border-navy-100 bg-white p-5 shadow-card sm:mt-12 sm:p-10">
              <ContactForm preselectedCategory={quoteFor} onCategoryChange={setQuoteFor} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
