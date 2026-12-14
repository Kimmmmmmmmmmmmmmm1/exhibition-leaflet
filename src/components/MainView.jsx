import artwork7Img from '../assets/artwork-7.png';

export default function MainView({ onNavigate, onOpenDetail }) {
  return (
    <main className="min-h-screen bg-[#E7E2D9] text-[#1E1C1A] relative overflow-hidden flex flex-col justify-between">
      {/* 레이어 1: 갤러리 벽면 & 콘크리트 바닥 */}
      <div className="absolute inset-0 z-0 pointer-events-none layer-wall">
        {/* 상단 석고 벽면 */}
        <div
          className="absolute inset-x-0 top-0 h-[66%]"
          style={{
            background:
              'linear-gradient(180deg, #EDE9E2 0%, #E6E1D8 65%, #DDD6CC 100%)',
          }}
        />
        {/* 벽-바닥 경계 이음새 */}
        <div
          className="absolute inset-x-0 top-[66%] h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, rgba(60,55,48,0.12) 0%, rgba(60,55,48,0.22) 50%, rgba(60,55,48,0.1) 100%)',
          }}
        />
        {/* 하단 콘크리트 바닥 */}
        <div
          className="absolute inset-x-0 top-[66%] bottom-0"
          style={{
            background:
              'linear-gradient(180deg, #B4B1AC 0%, #9E9B96 42%, #87847F 100%)',
          }}
        />
      </div>

      {/* 레이어 2: 우측 상단에서 내려오는 사선 자연광 & 창틀 그림자 */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden layer-sunlight">
        {/* 대각선 빛줄기 */}
        <div
          className="absolute -top-[20%] -right-[15%] w-[95%] h-[125%] rotate-[28deg]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,252,245,0) 0%, rgba(255,251,242,0.38) 38%, rgba(255,251,242,0.16) 68%, rgba(50,45,38,0.06) 85%, rgba(50,45,38,0) 100%)',
            filter: 'blur(8px)',
          }}
        />
        {/* 은은한 창틀 사선 그림자 */}
        <div
          className="absolute -top-[10%] right-[14%] w-[44px] h-[110%] rotate-[28deg]"
          style={{
            background:
              'linear-gradient(90deg, rgba(55,48,40,0) 0%, rgba(55,48,40,0.055) 50%, rgba(55,48,40,0) 100%)',
            filter: 'blur(6px)',
          }}
        />
      </div>

      {/* 레이어 3: 테라코타 유기적 곡선 드로잉 (SVG 선 애니메이션) */}
      <svg
        className="absolute inset-0 w-full h-full z-[2] pointer-events-none"
        viewBox="0 0 430 780"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* 좌측 상단에서 크게 호를 그리며 넘어가는 곡선 */}
        <path
          d="M -20 355 C 5 110, 185 85, 250 285 C 295 425, 360 475, 455 460"
          stroke="#9E5E4B"
          strokeWidth="1.15"
          strokeOpacity="0.72"
          className="layer-line-1"
        />
        {/* 중앙 우측을 가로질러 조각상으로 흘러내리는 리본 곡선 */}
        <path
          d="M -15 390 C 95 365, 240 315, 310 345 C 360 366, 330 420, 265 428 C 205 436, 235 475, 450 545"
          stroke="#9E5E4B"
          strokeWidth="1.05"
          strokeOpacity="0.68"
          className="layer-line-2"
        />
      </svg>

      {/* 포스터 본문 콘텐츠 */}
      <div className="relative z-10 flex-1 flex flex-col justify-between px-6 pt-7 pb-5">
        {/* 레이어 4: 상단 전시 메타 정보 */}
        <header className="flex items-start justify-between gap-3 landing-top">
          <div className="pt-0.5">
            <div className="flex items-center gap-3">
              <span className="font-serif text-[10.5px] tracking-[0.16em] text-[#2A2622] font-medium">
                LIVING MUSEUM
              </span>
              <span className="w-12 h-[0.75px] bg-[#2A2622]/45 inline-block" />
            </div>
            <div className="font-serif text-[10.5px] tracking-[0.16em] text-[#2A2622] font-medium mt-0.5">
              SPECIAL EXHIBITION
            </div>
          </div>

          <div className="text-right text-[#262320]">
            <div className="font-serif text-[17px] leading-[1.2] tracking-tight font-medium">
              2026. 12. 23 —<br />
              2027. 02. 28
            </div>
            <div className="text-[9.5px] text-[#262320]/75 mt-1 tracking-tight">
              화—일 10:00–19:00 · 월요일 휴관
            </div>
            <div className="mt-2.5 flex items-center justify-end gap-1.5 text-[11px] font-semibold">
              <span className="w-[1px] h-3 bg-[#262320]/50 inline-block" />
              <span>전시장 2</span>
            </div>
            <div className="text-[9.5px] text-[#262320]/70 mt-0.5">
              구 공학관 실험실 개조 복합문화공간
            </div>
          </div>
        </header>

        {/* 레이어 5: 중앙 타이포그래피 (전시명 & 부제) */}
        <div className="my-auto pt-4 pb-6">
          <h1 className="font-serif text-[37px] sm:text-[40px] font-semibold leading-[1.16] tracking-[-0.02em] text-[#1E1C1A] landing-item delay-2">
            통제 밖의 창작:
          </h1>
          <p className="font-serif text-[21px] sm:text-[23px] font-medium leading-[1.35] tracking-[-0.015em] text-[#2B2724] mt-1.5 landing-item delay-3">
            의도와 우연이 충돌할 때
          </p>
          <div className="flex items-center gap-2.5 mt-4 landing-item delay-4">
            <span className="w-5 h-[1.2px] bg-[#1E1C1A]/80 shrink-0" />
            <p className="text-[11px] sm:text-[11.5px] text-[#2B2724]/85 font-medium tracking-[-0.01em] leading-snug">
              완벽한 계획의 착각을 깨고 비인간과 우연을 끌어들인 9개의 실험
            </p>
          </div>
        </div>

        {/* 레이어 6: 펠트 조각 오브제 (벽-바닥 경계 위에 안착) */}
        <div className="relative -mx-6 mt-1 mb-2 layer-sculpture pointer-events-none">
          <div className="relative w-full h-[185px] sm:h-[205px] flex items-end justify-center overflow-hidden">
            {/* 바닥 접촉 그림자 */}
            <div
              className="absolute bottom-[14%] w-[82%] h-[22px]"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(35,30,26,0.34) 0%, rgba(35,30,26,0) 75%)',
                filter: 'blur(6px)',
              }}
            />
            <img
              src={artwork7Img}
              alt="로버트 모리스 무제 펠트 조각"
              className="w-[104%] max-w-none h-full object-cover object-[50%_62%] select-none"
              style={{
                filter: 'sepia(0.08) saturate(1.04) contrast(1.03) brightness(1.01)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 88% 72% at 50% 60%, #000 50%, rgba(0,0,0,0.65) 72%, transparent 96%)',
                maskImage:
                  'radial-gradient(ellipse 88% 72% at 50% 60%, #000 50%, rgba(0,0,0,0.65) 72%, transparent 96%)',
              }}
            />
          </div>
        </div>

        {/* 레이어 7: 바닥 좌측 영문 캡션 */}
        <div className="pt-1 landing-item delay-5">
          <div className="font-serif text-[11px] tracking-[0.22em] leading-[1.45] text-[#F5F2EC]/90 uppercase">
            CREATIVITY<br />
            BEYOND CONTROL
          </div>
          <div className="w-7 h-[0.75px] bg-[#F5F2EC]/60 mt-2" />
        </div>
      </div>

      {/* 하단 4버튼 퀵 네비게이션 바 */}
      <div className="relative z-20 px-4 pb-5 pt-2.5 bg-[#1E1C1A]/90 backdrop-blur-[2px] landing-item delay-5">
        <div className="grid grid-cols-4 gap-1.5 text-[11.5px] font-bold">
          <button
            type="button"
            onClick={() => onNavigate('structure')}
            className="py-3 px-2 bg-[#F2EFE9] text-[#1E1C1A] hover:bg-midnightblue hover:text-purewhite transition-colors flex items-center justify-between cursor-pointer"
          >
            <span>전시구성</span>
            <span className="text-[10px]">›</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('list')}
            className="py-3 px-2 bg-[#F2EFE9] text-[#1E1C1A] hover:bg-midnightblue hover:text-purewhite transition-colors flex items-center justify-between cursor-pointer"
          >
            <span>전시품목록</span>
            <span className="text-[10px]">›</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('floorplan')}
            className="py-3 px-2 bg-[#F2EFE9] text-[#1E1C1A] hover:bg-midnightblue hover:text-purewhite transition-colors flex items-center justify-center cursor-pointer"
          >
            <span>도면·동선</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenDetail(1)}
            className="py-3 px-2 bg-midnightblue text-purewhite hover:bg-[#9E5E4B] transition-colors flex items-center justify-between cursor-pointer"
          >
            <span>작품해설</span>
            <span className="text-[10px]">›</span>
          </button>
        </div>
      </div>
    </main>
  );
}
