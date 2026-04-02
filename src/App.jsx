import './index.css';
import Sidebar from './components/Sidebar';
import TopBanner from './components/TopBanner';
import PageHeader from './components/PageHeader';
import SearchBar from './components/SearchBar';
import Tabs from './components/Tabs';
import ObjectCard from './components/ObjectCard';
import FloatingSupportButton from './components/FloatingSupportButton';
import { objects } from './data/mock';

export default function App() {
  return (
    <div className="flex h-screen bg-[#f5f5f7] overflow-hidden w-full">
      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Banner */}
        <TopBanner />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto">
          <div className="px-8 py-7 max-w-[1400px]">
            <PageHeader />
            <SearchBar />
            <Tabs />

            {/* Cards grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {objects.map((obj) => (
                <ObjectCard key={obj.id} object={obj} />
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Floating support button */}
      <FloatingSupportButton />
    </div>
  );
}
