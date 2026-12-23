import { ShieldCheck, BadgeCheck, FileCheck, Timer } from 'lucide-react';
import { COMPANY } from '@/constants/company';

const commitments = [
  { icon: BadgeCheck, title: 'Linh kiện chính hãng', desc: 'Cam kết nguồn gốc rõ ràng, không sử dụng linh kiện trôi nổi hay loại rẻ kém chất lượng.' },
  { icon: FileCheck, title: 'Bảo hành bằng phiếu', desc: 'Mỗi linh kiện thay thế có phiếu bảo hành riêng, thời gian ghi rõ trên hoá đơn.' },
  { icon: Timer, title: 'Sửa nhanh, đúng hẹn', desc: 'Phần lớn sửa chữa hoàn tất trong ngày; trường hợp phức tạp được báo trước thời gian cụ thể.' },
  { icon: ShieldCheck, title: 'Giá báo trước khi sửa', desc: 'Không chẩn đoán chéo, không phát sinh chi phí nếu bạn chưa đồng ý báo giá.' },
];

export default function WarrantySection() {
  return (
    <section className="py-14 sm:py-20 lg:py-28">
      <div className="container-site">
        <div className="grid items-center gap-10 sm:gap-14 lg:grid-cols-2">
          <div className="reveal">
            <span className="section-label">Cam kết của chúng tôi</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Uy tín được xây dựng từ 2016
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-500">
              Hoạt động từ năm 2016, {COMPANY.name} hiểu rằng khách hàng quay lại không phải vì giá rẻ nhất — mà vì yên tâm nhất. Mọi dịch vụ Repair – Replace – Upgrade đều được tư vấn rõ ràng trước khi thực hiện.
            </p>
            <div className="mt-7 grid gap-5 sm:mt-8 sm:gap-6 sm:grid-cols-2">
              {commitments.map((c) => (
                <div key={c.title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-navy-500">{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal relative">
            <img
              src="https://images.pexels.com/photos/7639374/pexels-photo-7639374.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Kỹ thuật viên sửa chữa bo mạch laptop"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
            />
            <div className="absolute -bottom-5 left-4 rounded-2xl bg-navy-900 p-5 shadow-card-hover sm:-bottom-6 sm:-left-8 sm:p-6">
              <p className="text-3xl font-extrabold text-white">
                2016
              </p>
              <p className="mt-1 text-xs font-medium text-navy-300">Năm bắt đầu hoạt động<br />Apple Service & Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
