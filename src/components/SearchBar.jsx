import { Search, Plus } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="flex items-center justify-between gap-4 mb-5">
      <div className="relative w-72">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          strokeWidth={1.75}
        />
        <input
          type="text"
          placeholder="Поиск по названию"
          className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-gray-200 rounded-md text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#E53935] focus:border-[#E53935] transition-colors"
        />
      </div>
      <button className="flex items-center gap-1.5 px-4 py-2 bg-[#E53935] hover:bg-[#C62828] text-white text-sm font-medium rounded-md transition-colors">
        <Plus size={16} strokeWidth={2} />
        Создать
      </button>
    </div>
  );
}
