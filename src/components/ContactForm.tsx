import { useState } from 'react';
import { Send, CheckCircle2, ChevronDown } from 'lucide-react';
import { COMPANY } from '@/constants/company';

const deviceCategories = [
  'Laptop & Máy tính',
  'Máy tính bảng & Thiết bị di động',
  'Màn hình tương tác',
  'Máy chiếu & Thiết bị trình chiếu',
  'Thiết bị mạng & Hạ tầng CNTT',
  'Khác / Chưa rõ nhu cầu',
];

const inputClass =
  'w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm text-navy-900 placeholder-navy-300 outline-none transition-colors focus:border-accent-500 focus:ring-2 focus:ring-accent-100';

export default function ContactForm({
  preselectedCategory,
  onCategoryChange,
}: {
  preselectedCategory: string | null;
  onCategoryChange?: (value: string | null) => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    org: '',
    quantity: '',
    category: '',
    message: '',
  });

  const selectedCategory = preselectedCategory ?? form.category;

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (key === 'category') onCategoryChange?.(value || null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-500/10">
          <CheckCircle2 className="h-8 w-8 text-teal-600" />
        </span>
        <h3 className="mt-6 text-xl font-bold text-navy-900">Đã gửi yêu cầu thành công</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-navy-500">
          Cảm ơn {form.name || 'bạn'}! Đội ngũ tư vấn của {COMPANY.name} sẽ liên hệ với bạn trong vòng 30 phút trong giờ làm việc.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 text-sm font-semibold text-accent-700 transition-colors hover:text-accent-800"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
      <div className="grid gap-4 sm:gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-name" className="mb-1.5 block text-sm font-semibold text-navy-800">
            Họ và tên <span className="text-red-500">*</span>
          </label>
          <input
            id="ct-name"
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Nguyễn Văn A"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ct-phone" className="mb-1.5 block text-sm font-semibold text-navy-800">
            Số điện thoại <span className="text-red-500">*</span>
          </label>
          <input
            id="ct-phone"
            required
            type="tel"
            pattern="[0-9+\s.-]{8,15}"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder={COMPANY.phone}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-org" className="mb-1.5 block text-sm font-semibold text-navy-800">
            Tên tổ chức / Đơn vị
          </label>
          <input
            id="ct-org"
            value={form.org}
            onChange={(e) => update('org', e.target.value)}
            placeholder="Ví dụ: tên trường, trung tâm hoặc doanh nghiệp"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ct-qty" className="mb-1.5 block text-sm font-semibold text-navy-800">
            Số lượng thiết bị dự kiến
          </label>
          <input
            id="ct-qty"
            type="number"
            min="1"
            value={form.quantity}
            onChange={(e) => update('quantity', e.target.value)}
            placeholder="Ví dụ: 30"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="ct-cat" className="mb-1.5 block text-sm font-semibold text-navy-800">
          Nhóm thiết bị quan tâm
        </label>
        <div className="relative">
          <select
            id="ct-cat"
            value={selectedCategory ?? ''}
            onChange={(e) => update('category', e.target.value)}
            className={`${inputClass} appearance-none pr-10 ${preselectedCategory ? 'border-accent-400 bg-accent-50/50' : ''}`}
          >
            <option value="">— Chọn nhóm thiết bị —</option>
            {deviceCategories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" />
        </div>
        {preselectedCategory && (
          <p className="mt-2 text-xs text-teal-600">
            Đã chọn từ danh mục: <strong>{preselectedCategory}</strong>
          </p>
        )}
      </div>

      <div>
        <label htmlFor="ct-msg" className="mb-1.5 block text-sm font-semibold text-navy-800">
          Mô tả nhu cầu
        </label>
        <textarea
          id="ct-msg"
          rows={5}
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Mô tả ngắn về dự án: đối tượng sử dụng, không gian lắp đặt, ngân sách dự kiến…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <button type="submit" className="btn-primary w-full !py-3.5 text-base">
        <Send className="h-4 w-4" />
        Gửi yêu cầu tư vấn
      </button>
      <p className="text-center text-xs text-navy-400">
        Thông tin của bạn được bảo mật và chỉ dùng để liên hệ tư vấn.
      </p>
    </form>
  );
}
