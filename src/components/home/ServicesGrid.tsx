import { Battery, MonitorSmartphone, Keyboard, Watch, TabletSmartphone, ScreenShare, Sparkles, ArrowRight } from 'lucide-react';

const services = [
  { icon: Battery, title: 'Thay pin iPhone, MacBook', desc: 'Pin chính hãng, thay trong 1–2 giờ, có phiếu bảo hành riêng.' },
  { icon: MonitorSmartphone, title: 'Thay màn hình, mặt kính', desc: 'Màn hình nguyên bản, hiển thị sắc nét như mới từ nhà máy.' },
  { icon: Keyboard, title: 'Sửa bàn phím, trackpad', desc: 'Xử lý liệt phím, đơ trackpad cho toàn bộ dòng MacBook.' },
  { icon: Sparkles, title: 'Vệ sinh, cứu dữ liệu', desc: 'Vệ sinh bảo dưỡng định kỳ, cứu dữ liệu khi máy ngưng hoạt động.' },
  { icon: Watch, title: 'Sửa Apple Watch', desc: 'Thay pin, mặt kính, sửa lỗi phần mềm cho các dòng Watch.' },
  { icon: TabletSmartphone, title: 'Sửa iPad', desc: 'Thay màn hình, pin, sửa cổng sạc cho mọi thế hệ iPad.' },
];

const eduEquipment = [
  { icon: MonitorSmartphone, name: 'Máy tính bàn & laptop cho phòng máy học' },
  { icon: ScreenShare, name: 'Máy chiếu, màn hình tương tác thông minh' },
  { icon: TabletSmartphone, name: 'Tablet học tập & xe đẩy sạc đồng loạt' },
  { icon: Keyboard, name: 'Thiết bị ngoại vi: bàn phím, chuột, tai nghe' },
  { icon: Watch, name: 'Thiết bị mạng, camera và hạ tầng lớp học số' },
];

export default function ServicesGrid() {
  return (
    <section id="dich-vu" className="bg-navy-50 py-14 sm:py-20 lg:py-28">
      <div className="container-site">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label">Dịch vụ nổi bật</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Sửa chữa Apple — đúng lỗi, đúng giá, đúng hẹn
          </h2>
          <p className="mt-4 text-base text-navy-500">
            Mọi dịch vụ đều chẩn đoán miễn phí và báo giá minh bạch trước khi tiến hành. Giá cuối theo khảo sát thực tế.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-7"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-base font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-500">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <a href="#dat-lich" className="btn-primary !px-8">
            Đặt lịch sửa chữa
          </a>
        </div>

        {/* Education equipment catalog */}
        <div id="thiet-bi-giao-duc" className="reveal mt-16 scroll-mt-24 sm:mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">Danh mục thiết bị giáo dục</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Trang bị công nghệ toàn diện cho trường học
            </h2>
            <p className="mt-4 text-base text-navy-500">
              Cung cấp số lượng lớn theo dự án, đầy đủ hợp đồng, hóa đơn và hỗ trợ kỹ thuật suốt vòng đời thiết bị.
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:mt-12 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {eduEquipment.map((e, i) => (
              <div
                key={e.name}
                className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-6"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                  <e.icon className="h-5 w-5" />
                </div>
                <p className="text-sm font-semibold leading-snug text-navy-800">{e.name}</p>
              </div>
            ))}
            <a
              href="#lien-he"
              className="flex items-center justify-center gap-2 rounded-2xl bg-navy-900 p-6 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-navy-800"
            >
              Yêu cầu danh mục & báo giá
              <ArrowRight className="h-4 w-4 text-accent-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
