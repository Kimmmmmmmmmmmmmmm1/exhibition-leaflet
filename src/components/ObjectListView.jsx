import { useState } from 'react';
import { artworks } from '../data/exhibitionData';
import ArtworkImage from './ArtworkImage';

const FILTERS = [
  { id: 'all', label: '전체 (9)' },
  { id: '1', label: '섹션 1' },
  { id: '2', label: '섹션 2' },
  { id: '3', label: '섹션 3' },
];

export default function ObjectListView({ onNavigate, onOpenDetail }) {
  const [filter, setFilter] = useState('all');

  const items = filter === 'all' ? artworks : artworks.filter((w) => w.section === filter);

  return (
    <section className="flex-1 flex flex-col bg-purewhite px-5 py-5">
      <div className="flex items-center justify-between mb-4 sub-anim sub-delay-1">
        <div>
          <div className="text-[10px] font-bold tracking-widest text-pastelblue uppercase">
            EXHIBITION OBJECT LIST
          </div>
          <h2 className="text-lg font-extrabold text-midnightblue">전시품 목록 (총 9점)</h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('floorplan')}
          className="text-[11px] font-bold min-h-[44px] px-3 py-1.5 bg-lightgray text-midnightblue hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
        >
          전시장 도면
        </button>
      </div>

      {/* 섹션 필터 바 */}
      <div className="grid grid-cols-4 gap-1.5 mb-5 text-[11px] font-bold sub-anim sub-delay-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`min-h-[44px] py-2.5 transition-colors cursor-pointer ${
              filter === f.id
                ? 'bg-midnightblue text-purewhite'
                : 'bg-lightgray text-deepnavy'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 2열 그리드 전시품 카드 */}
      <div key={filter} className="grid grid-cols-2 gap-x-3.5 gap-y-5 pb-10 sub-anim sub-delay-3">
        {items.map((work, idx) => (
          <button
            key={work.id}
            type="button"
            onClick={() => onOpenDetail(work.id)}
            style={{ animationDelay: `${(idx * 0.05).toFixed(2)}s` }}
            className="stagger-card text-left group focus:outline-none cursor-pointer"
          >
            <div className="w-full aspect-square bg-lightgray p-2 overflow-hidden mb-2 relative flex items-center justify-center">
              <span className="absolute top-0 left-0 bg-midnightblue text-purewhite text-[10px] font-bold px-2 py-0.5 z-10">
                {work.id}
              </span>
              <ArtworkImage
                src={work.image}
                fallback={work.fallback}
                alt={work.shortTitle}
                placeholderLabel={`0${work.id}. ${work.shortTitle}`}
                lazy
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="text-[12.5px] font-bold text-midnightblue truncate">
              {work.shortTitle}
            </div>
            <div className="text-[11px] text-deepnavy/65 truncate">{work.artist}</div>
          </button>
        ))}
      </div>
    </section>
  );
}
