import { useCountUp, useInViewOnce } from '@/hooks/useCountUp';

const stats = [
  { value: 2016, label: 'Năm thành lập', suffix: '' },
  { value: 7, label: 'Kỹ thuật viên lành nghề', suffix: '+' },
  { value: 25000, label: 'Lượt sửa chữa thành công', suffix: '+' },
  { value: 98, label: 'Khách hàng hài lòng', suffix: '%' },
];

function StatItem({ value, label, suffix, start }: { value: number; label: string; suffix: string; start: boolean }) {
  const count = useCountUp(value, start);
  return (
    <div className="text-center">
      <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {count.toLocaleString('vi-VN')}
        <span className="text-accent-400">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-navy-300">{label}</p>
    </div>
  );
}

export default function StatsStrip() {
  const { ref, inView } = useInViewOnce<HTMLDivElement>();

  return (
    <section ref={ref} className="relative overflow-hidden bg-navy-900">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(11,108,255,0.35) 0%, transparent 50%), radial-gradient(circle at 80% 30%, rgba(20,184,166,0.2) 0%, transparent 50%)',
        }}
      />
      <div className="container-site relative grid grid-cols-2 gap-10 py-14 lg:grid-cols-4">
        {stats.map((s) => (
          <StatItem key={s.label} {...s} start={inView} />
        ))}
      </div>
    </section>
  );
}
