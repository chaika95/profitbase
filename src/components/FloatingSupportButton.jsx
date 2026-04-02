import { MessageCircle } from 'lucide-react';

export default function FloatingSupportButton() {
  return (
    <button
      className="fixed bottom-6 right-6 w-12 h-12 bg-[#E53935] hover:bg-[#C62828] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50"
      aria-label="Поддержка"
    >
      <MessageCircle size={20} strokeWidth={1.75} />
    </button>
  );
}
