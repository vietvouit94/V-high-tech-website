import { ClipboardList, SearchCheck, Wrench, ShieldCheck } from 'lucide-react';

const steps = [
  { icon: ClipboardList, title: 'Tiếp nhận', desc: 'Đăng ký online hoặc mang thiết bị trực tiếp đến trung tâm. Kiểm tra tình trạng cùng bạn ngay tại quầy.' },
  { icon: SearchCheck, title: 'Chẩn đoán & báo giá', desc: 'Kỹ thuật viên chẩn đoán chi tiết lỗi, báo giá minh bạch trước khi sửa — không phát sinh phí ẩn.' },
  { icon: Wrench, title: 'Sửa chữa', desc: 'Thay thế bằng linh kiện chính hãng, quy trình chuẩn kỹ thuật bởi đội ngũ 7 kỹ thuật viên lành nghề.' },
  { icon: ShieldCheck, title: 'Bảo hành', desc: 'Nghiệm thu cùng khách hàng, kích hoạt phiếu bảo hành rõ ràng cho từng linh kiện đã thay.' },
];

export default function ProcessSteps() {
  return (
    <section id="quy-trinh" className="bg-navy-50 py-14 sm:py-20 lg:py-28">
      <div className="container-site">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label">Quy trình làm việc</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            4 bước minh bạch, không bất ngờ
          </h2>
          <p className="mt-4 text-base text-navy-500">
            Bạn biết trước mình sẽ trả bao nhiêu và vì sao — đó là cam kết kể từ ngày đầu thành lập.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="reveal relative rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-7"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="absolute right-6 top-6 text-4xl font-extrabold text-navy-100">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
