import {
  ChevronRight,
  ChevronDown,
  FlaskConical,
  ArrowRightCircle,
  Building2,
  Tag,
  TrendingUp,
  FileText,
  Image,
  PenLine,
  BarChart2,
  Settings,
  LayoutGrid,
  Link2,
  UserCircle,
  CalendarCheck,
  Upload,
  Code2,
  Users,
  Grid2x2,
  Receipt,
  ChevronsLeft,
} from 'lucide-react';
import { navItems } from '../data/mock';

const iconMap = {
  flask: FlaskConical,
  'arrow-right-circle': ArrowRightCircle,
  'building-2': Building2,
  tag: Tag,
  'trending-up': TrendingUp,
  'file-text': FileText,
  image: Image,
  'pen-line': PenLine,
  'bar-chart-2': BarChart2,
  settings: Settings,
  'layout-grid': LayoutGrid,
  'link-2': Link2,
  'user-circle': UserCircle,
  'calendar-check': CalendarCheck,
  upload: Upload,
  'code-2': Code2,
  users: Users,
  'grid-2x2': Grid2x2,
  receipt: Receipt,
};

function NavItem({ item }) {
  const Icon = iconMap[item.icon] || Building2;

  return (
    <li>
      <button
        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors group ${
          item.active
            ? 'bg-red-50 text-[#E53935] font-medium'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
        }`}
      >
        <Icon
          size={16}
          className={`flex-shrink-0 ${item.active ? 'text-[#E53935]' : 'text-gray-400 group-hover:text-gray-600'}`}
          strokeWidth={1.75}
        />
        <span className="flex-1 text-left leading-snug">{item.label}</span>
        {item.hasChevron && (
          <ChevronRight
            size={14}
            className={`flex-shrink-0 ${item.active ? 'text-[#E53935]' : 'text-gray-350'}`}
            strokeWidth={1.75}
          />
        )}
      </button>
    </li>
  );
}

export default function Sidebar() {
  return (
    <aside className="w-56 min-w-[224px] bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0 overflow-y-auto">
      {/* User block */}
      <div className="flex items-center gap-2.5 px-3 py-4 border-b border-gray-100">
        <div className="w-7 h-7 bg-[#E53935] rounded flex items-center justify-center flex-shrink-0">
          <span className="text-white text-xs font-bold leading-none">P</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold text-gray-800 truncate leading-tight">
            Серегин Евгений
          </div>
          <div className="text-[11px] text-gray-400 truncate leading-tight mt-0.5">АН Этажи</div>
        </div>
        <ChevronDown size={14} className="text-gray-400 flex-shrink-0" strokeWidth={1.75} />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-4">
        {navItems.map((group) => (
          <div key={group.group}>
            <div className="px-3 mb-1 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              {group.group}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <NavItem key={item.label} item={item} />
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-100 px-3 py-3 flex items-center justify-between">
        <button className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 transition-colors">
          <span className="text-base leading-none">🇷🇺</span>
          <span className="text-xs text-gray-500">RU</span>
        </button>
        <button className="p-1 rounded hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600">
          <ChevronsLeft size={15} strokeWidth={1.75} />
        </button>
      </div>
    </aside>
  );
}
