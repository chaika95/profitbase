import { useState } from 'react';

const tabs = ['Активные', 'Архив'];

export default function Tabs() {
  const [active, setActive] = useState('Активные');

  return (
    <div className="border-b border-gray-200 mb-6">
      <div className="flex gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`pb-2.5 text-sm font-medium transition-colors relative ${
              active === tab
                ? 'text-[#E53935]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
            {active === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E53935] rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
