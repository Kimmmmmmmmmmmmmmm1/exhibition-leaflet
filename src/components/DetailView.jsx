import { useEffect, useRef, useState } from 'react';
import { artworks } from '../data/exhibitionData';
import ArtworkImage from './ArtworkImage';

const SWIPE_THRESHOLD = 50;
const FLICK_THRESHOLD = 30;
const FLICK_MAX_MS = 250;

export default function DetailView({ workId, onSelectWork, onNavigate }) {
  const work = artworks.find((w) => w.id === workId) || artworks[0];
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchRef = useRef(null);

  const prevId = work.id <= 1 ? artworks.length : work.id - 1;
  const nextId = work.id >= artworks.length ? 1 : work.id + 1;

  useEffect(() => {
    const prevWork = artworks.find((w) => w.id === prevId);
    const nextWork = artworks.find((w) => w.id === nextId);
    [prevWork?.image, nextWork?.image].forEach((src) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
    });
  }, [prevId, nextId]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxOpen]);

  const handlePrev = () => {
    onSelectWork(prevId);
  };

  const handleNext = () => {
    onSelectWork(nextId);
  };

  const handleTouchStart = (e) => {
    if (lightboxOpen || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      lastX: touch.clientX,
      startTime: Date.now(),
      axis: null,
    };
  };

  const handleTouchMove = (e) => {
    const state = touchRef.current;
    if (!state || e.touches.length !== 1) return;

    const touch = e.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;
    state.lastX = touch.clientX;

    if (!state.axis) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      state.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'x' : 'y';
    }

    if (state.axis === 'x') {
      setIsDragging(true);
      const damped = Math.max(-90, Math.min(90, dx * 0.45));
      setDragOffset(damped);
    }
  };

  const resetSwipe = () => {
    touchRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleTouchEnd = () => {
    const state = touchRef.current;
    if (!state) return;

    const dx = state.lastX - state.startX;
    const elapsed = Date.now() - state.startTime;
    const isHorizontal = state.axis === 'x';

    resetSwipe();

    if (!isHorizontal) return;
    const passed =
      Math.abs(dx) >= SWIPE_THRESHOLD ||
      (elapsed <= FLICK_MAX_MS && Math.abs(dx) >= FLICK_THRESHOLD);

    if (!passed) return;
    if (dx < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <section
      key={work.id}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={resetSwipe}
      style={{
        transform: dragOffset ? `translateX(${dragOffset}px)` : undefined,
        transition: isDragging ? 'none' : 'transform 200ms ease-out',
      }}
      className="flex-1 flex flex-col bg-purewhite px-5 pt-5 pb-0 overflow-x-hidden touch-pan-y"
    >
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
              <div className="w-20 min-h-[44px] py-2 bg-midnightblue text-purewhite text-center text-xs font-extrabold flex items-center justify-center">
                {work.id}
              </div>
              <button
                type="button"
                onClick={handlePrev}
                className="px-3 min-h-[44px] py-2 bg-lightgray text-xs font-bold text-deepnavy hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
              >
                ‹ 이전
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="px-3 min-h-[44px] py-2 bg-lightgray text-xs font-bold text-deepnavy hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
              >
                다음 ›
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('list')}
            className="min-h-[44px] py-2 px-3 bg-lightgray text-xs font-bold text-midnightblue hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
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
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="작품 이미지 크게 보기"
          className="w-full bg-lightgray p-3 flex items-center justify-center min-h-[220px] overflow-hidden cursor-zoom-in"
        >
          <ArtworkImage
            src={work.image}
            fallback={work.fallback}
            alt={`${work.artist} ${work.title}`}
            placeholderLabel={`0${work.id}. ${work.shortTitle}`}
            fadeOnLoad
            className="w-full max-h-[320px] object-contain mx-auto block"
          />
        </button>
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
      <p className="text-[13.5px] leading-[1.85] text-deepnavy pb-6 sub-anim sub-delay-5">
        {work.desc}
      </p>

      {/* 한 손 조작 하단 고정 내비게이션 */}
      <div className="sticky bottom-0 -mx-5 mt-auto bg-purewhite/95 backdrop-blur-sm border-t border-lightgray px-5 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] grid grid-cols-4 gap-1.5 z-30">
        <button
          type="button"
          onClick={handlePrev}
          className="min-h-[44px] bg-lightgray text-xs font-bold text-deepnavy hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
        >
          ‹ 이전
        </button>
        <button
          type="button"
          onClick={() => onNavigate('list')}
          className="min-h-[44px] bg-lightgray text-xs font-bold text-midnightblue hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
        >
          목록
        </button>
        <button
          type="button"
          onClick={() => onNavigate('floorplan')}
          className="min-h-[44px] bg-lightgray text-xs font-bold text-midnightblue hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer"
        >
          도면
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="min-h-[44px] bg-midnightblue text-xs font-bold text-purewhite hover:bg-deepnavy transition-colors cursor-pointer"
        >
          다음 ›
        </button>
      </div>

      {/* 이미지 라이트박스 */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-deepnavy/92 flex items-center justify-center p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <button
            type="button"
            aria-label="이미지 닫기"
            onClick={() => setLightboxOpen(false)}
            className="fixed top-[max(0.75rem,env(safe-area-inset-top))] right-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-purewhite text-base font-bold bg-deepnavy/60 cursor-pointer z-10"
          >
            ✕
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-full flex items-center justify-center touch-pinch-zoom"
          >
            <ArtworkImage
              src={work.image}
              fallback={work.fallback}
              alt={`${work.artist} ${work.title}`}
              placeholderLabel={`0${work.id}. ${work.shortTitle}`}
              blurUp={false}
              className="max-w-full max-h-[86vh] object-contain block"
            />
          </div>
        </div>
      )}
    </section>
  );
}
