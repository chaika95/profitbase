import { Home, LayoutList } from 'lucide-react';

export default function ObjectCard({ object }) {
  const { name, type, createdAt, houses, premises, image } = object;

  return (
    <article className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md hover:border-gray-300 transition-all duration-200 cursor-pointer group flex flex-col">
      {/* Image */}
      <div className="w-full h-[148px] bg-gray-100 overflow-hidden relative flex-shrink-0">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 items-center justify-center text-gray-400 text-xs hidden"
          aria-hidden="true"
        >
          Нет изображения
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-[14px] font-semibold text-gray-900 leading-snug mb-1 truncate">
          {name}
        </h3>
        <p className="text-[12px] text-gray-400 mb-4 leading-snug">
          {type} создан {createdAt}
        </p>

        {/* Metrics */}
        <div className="mt-auto flex items-center gap-4 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-500">
            <Home size={13} strokeWidth={1.75} className="text-gray-400" />
            <span className="text-[12px]">{houses} {housesLabel(houses)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-500">
            <LayoutList size={13} strokeWidth={1.75} className="text-gray-400" />
            <span className="text-[12px]">{premises} {premisesLabel(premises)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function housesLabel(n) {
  if (n === 0) return 'домов';
  if (n === 1) return 'дом';
  if (n >= 2 && n <= 4) return 'дома';
  return 'домов';
}

function premisesLabel(n) {
  if (n === 0) return 'помещений';
  if (n === 1) return 'помещение';
  if (n >= 2 && n <= 4) return 'помещения';
  return 'помещений';
}
