import { ArrowLeft } from 'lucide-react';

export default function PageHeader() {
  return (
    <div className="mb-5">
      <button className="flex items-center gap-1.5 text-[13px] text-gray-400 hover:text-gray-600 transition-colors mb-3">
        <ArrowLeft size={14} strokeWidth={1.75} />
        <span>Мои объекты</span>
      </button>
      <h1 className="text-[26px] font-semibold text-gray-900 leading-tight tracking-tight">
        Мои объекты
      </h1>
    </div>
  );
}
