import { artworks } from '../data/exhibitionData';
import ArtworkImage from './ArtworkImage';

export default function DetailView({ workId, onSelectWork, onNavigate }) {
  const work = artworks.find((w) => w.id === workId) || artworks[0];

  const handlePrev = () => {
    const prevId = work.id <= 1 ? artworks.length : work.id - 1;
    onSelectWork(prevId);
  };

  const handleNext = () => {
    const nextId = work.id >= artworks.length ? 1 : work.id + 1;
    onSelectWork(nextId);
  };

  return (
    <section key={work.id} className="flex-1 flex flex-col bg-purewhite px-5 py-5">
      <div className="space-y-3.5 mb-5">
        <div className="sub-anim sub-delay-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-midnightblue/75 mb-1.5">
            <span className="w-[3px] h-3 bg-pastelblue inline-block" />
            <span>주제</span>
          </div>
          <div className="w-full py-2.5 px-3 bg-lightgray text-center text-xs font-bold text-midnightblue">
            {work.sectionTitle}
          </div>
        </div>

        <div className="flex items-end justify-between gap-2 sub-anim sub-delay-2">
          <div className="flex-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-midnightblue/75 mb-1.5">
              <span className="w-[3px] h-3 bg-pastelblue inline-block" />
              <span>전시품</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-20 py-2 bg-midnightblue text-purewhite text-center text-xs font-extrabold">
                {work.id}
              </div>
              <button
                type="button"
                onClick={handlePrev}
                className="px-3 py-2 bg-lightgray text-xs font-bold text-deepnavy hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
              >
                ‹ 이전
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="px-3 py-2 bg-lightgray text-xs font-bold text-deepnavy hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
              >
                다음 ›
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('list')}
            className="py-2 px-3 bg-lightgray text-xs font-bold text-midnightblue hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
          >
            목록으로
          </button>
        </div>
      </div>

      {/* 작품 제목 및 단독 이미지 */}
      <div className="pt-2 mb-4 sub-anim sub-delay-3">
        <h2 className="text-[18px] font-extrabold text-midnightblue mb-3">
          {work.artist}, {work.title}
        </h2>
        <div className="bg-lightgray p-3 flex items-center justify-center min-h-[220px]">
          <ArtworkImage
            src={work.image}
            fallback={work.fallback}
            alt={`${work.artist} ${work.title}`}
            placeholderLabel={`0${work.id}. ${work.shortTitle}`}
            fadeOnLoad
            className="w-full max-h-[320px] object-contain mx-auto block transition-opacity duration-300"
          />
        </div>
      </div>

      {/* 캡션 리스트 목록 */}
      <ul className="text-xs text-deepnavy/80 space-y-1.5 bg-lightgray/65 p-4 mb-4 sub-anim sub-delay-4">
        <li>
          <span className="font-bold text-midnightblue">작가</span> · {work.artist}
        </li>
        <li>
          <span className="font-bold text-midnightblue">재료</span> · {work.material}
        </li>
        <li>
          <span className="font-bold text-midnightblue">크기</span> · {work.size}
        </li>
        <li>
          <span className="font-bold text-midnightblue">연도 및 위치</span> · {work.year} / {work.location}
        </li>
      </ul>

      {/* 작품 해설문 본문 */}
      <p className="text-[13.5px] leading-[1.85] text-deepnavy pb-10 sub-anim sub-delay-5">
        {work.desc}
      </p>
    </section>
  );
}
