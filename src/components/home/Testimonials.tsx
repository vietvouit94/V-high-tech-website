import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const values = [
  {
    name: 'Reliable Service',
    role: 'Cam kết dịch vụ',
    text: 'Tư vấn rõ ràng, quy trình minh bạch và luôn ưu tiên sự an tâm của khách hàng trong từng lần sử dụng dịch vụ.',
  },
  {
    name: 'Fast Turnaround',
    role: 'Cam kết tiến độ',
    text: 'Tập trung xử lý đúng nhu cầu, phản hồi nhanh và cập nhật thông tin rõ ràng trong suốt quá trình hỗ trợ.',
  },
  {
    name: 'Customer First',
    role: 'Giá trị phục vụ',
    text: 'Mọi giải pháp được tư vấn dựa trên nhu cầu thực tế của khách hàng, từ thiết bị Apple đến hệ thống công nghệ.',
  },
  {
    name: 'Repair – Replace – Upgrade',
    role: 'Apple Service & Support',
    text: 'Hỗ trợ các thiết bị MacBook, iPhone, iPad, Apple Watch và AirPods với tinh thần chuyên nghiệp, tận tâm.',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(2);

  useEffect(() => {
    const update = () => setVisible(window.innerWidth < 768 ? 1 : 2);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const maxIndex = values.length - visible;

  useEffect(() => {
    if (index > maxIndex) setIndex(0);
  }, [index, maxIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  return (
    <section className="bg-navy-50 py-14 sm:py-20 lg:py-28">
      <div className="container-site">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label">Giá trị dịch vụ</span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Điều V-HIGH TECH luôn theo đuổi
          </h2>
        </div>

        <div className="reveal relative mt-9 sm:mt-12">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
            >
              {values.map((value) => (
                <div key={value.name} className="shrink-0 px-3" style={{ width: `${100 / visible}%` }}>
                  <figure className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
                    <Quote className="h-8 w-8 text-accent-200" />
                    <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">{value.text}</blockquote>
                    <div className="mt-5 flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <figcaption className="mt-4 border-t border-navy-100 pt-4">
                      <p className="text-sm font-bold text-navy-900">{value.name}</p>
                      <p className="mt-0.5 text-xs text-navy-400">{value.role}</p>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-700 transition-colors hover:border-accent-400 hover:text-accent-700"
              aria-label="Giá trị trước"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-accent-600' : 'w-2 bg-navy-200 hover:bg-navy-300'}`}
                  aria-label={`Đến giá trị ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-200 bg-white text-navy-700 transition-colors hover:border-accent-400 hover:text-accent-700"
              aria-label="Giá trị tiếp theo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
