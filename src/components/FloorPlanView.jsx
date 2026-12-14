const FLOOR_MARKERS = [
  { id: 1, x: 28, y: 114, tx: 39, ty: 129, fill: '#1D2D44', textFill: '#FFFFFF' },
  { id: 2, x: 34, y: 176, tx: 45, ty: 191, fill: '#1D2D44', textFill: '#FFFFFF' },
  { id: 3, x: 122, y: 176, tx: 133, ty: 191, fill: '#1D2D44', textFill: '#FFFFFF' },
  { id: 4, x: 138, y: 106, tx: 149, ty: 121, fill: '#8DA9C4', textFill: '#111827' },
  { id: 5, x: 175, y: 34, tx: 186, ty: 49, fill: '#8DA9C4', textFill: '#111827' },
  { id: 6, x: 315, y: 34, tx: 326, ty: 49, fill: '#8DA9C4', textFill: '#111827' },
  { id: 7, x: 280, y: 104, tx: 291, ty: 119, fill: '#111827', textFill: '#FFFFFF' },
  { id: 8, x: 328, y: 176, tx: 339, ty: 191, fill: '#111827', textFill: '#FFFFFF' },
  { id: 9, x: 372, y: 156, tx: 383, ty: 171, fill: '#111827', textFill: '#FFFFFF' },
];

export default function FloorPlanView({ onOpenDetail }) {
  return (
    <section className="flex-1 flex flex-col bg-purewhite px-5 py-5">
      <div className="flex items-center justify-between mb-3 sub-anim sub-delay-1">
        <div>
          <div className="text-[10px] font-bold tracking-widest text-pastelblue uppercase">
            GALLERY 02 FLOOR PLAN
          </div>
          <h2 className="text-lg font-extrabold text-midnightblue">전시장 구성 도면</h2>
        </div>
        <span className="text-xs font-bold bg-lightgray text-midnightblue px-2.5 py-1">
          전시장 2 (H 420cm)
        </span>
      </div>

      <p className="text-xs text-deepnavy/75 leading-relaxed mb-4 sub-anim sub-delay-2">
        넓은 메인 홀을 지나 64cm 폭의 좁은 통로를 거쳐 분리된 독립실로 들어가는 동선이에요. 도면의 번호를 누르면 해당 전시품 상세 화면으로 바로 이동해요.
      </p>

      {/* 전시장 2 도면 SVG */}
      <div className="bg-lightgray p-3.5 mb-4 sub-anim sub-delay-3">
        <svg viewBox="0 0 420 235" className="w-full h-auto block select-none">
          <rect x="12" y="16" width="396" height="200" fill="#FFFFFF" stroke="#111827" strokeWidth="2.5" />
          <line x1="272" y1="84" x2="272" y2="216" stroke="#111827" strokeWidth="2.5" />
          <line x1="272" y1="84" x2="284" y2="84" stroke="#111827" strokeWidth="2.5" />
          <line x1="308" y1="84" x2="408" y2="84" stroke="#111827" strokeWidth="2.5" />

          <rect x="28" y="12" width="38" height="8" fill="#8DA9C4" />
          <text x="47" y="34" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#1D2D44">
            전시제목
          </text>
          <text x="47" y="44" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#1D2D44">
            및 서문
          </text>

          <text x="47" y="28" fontSize="7" textAnchor="middle" fill="#8DA9C4">87.5cm</text>
          <text x="205" y="29" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#1D2D44">1860cm</text>
          <text x="26" y="112" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#1D2D44" transform="rotate(-90 26 112)">
            744cm
          </text>
          <text x="115" y="130" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#8DA9C4">H420cm</text>
          <text x="142" y="208" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#1D2D44">1310cm</text>
          <text x="255" y="146" fontSize="7.5" fontWeight="bold" textAnchor="middle" fill="#1D2D44">580cm</text>
          <text x="296" y="78" fontSize="7.5" fontWeight="bold" textAnchor="middle" fill="#1D2D44">64cm</text>
          <text x="360" y="54" fontSize="7.5" fontWeight="bold" textAnchor="middle" fill="#1D2D44">164cm</text>
          <text x="355" y="96" fontSize="7.5" fontWeight="bold" textAnchor="middle" fill="#1D2D44">416cm</text>
          <text x="290" y="146" fontSize="7.5" fontWeight="bold" textAnchor="middle" fill="#1D2D44">562cm</text>
          <text x="390" y="146" fontSize="7.5" fontWeight="bold" textAnchor="middle" fill="#1D2D44">580cm</text>
          <text x="340" y="208" fontSize="8" fontWeight="bold" textAnchor="middle" fill="#1D2D44">600cm</text>

          <polyline
            points="47,50 40,125 60,182 142,182 195,130 140,60 315,60 296,84 296,135 340,185 385,152"
            fill="none"
            stroke="#8DA9C4"
            strokeWidth="2"
            strokeDasharray="4 3"
          />

          {FLOOR_MARKERS.map((m) => (
            <g key={m.id} onClick={() => onOpenDetail(m.id)} className="cursor-pointer">
              <rect x={m.x} y={m.y} width="22" height="22" fill={m.fill} />
              <text x={m.tx} y={m.ty} fontSize="10" fontWeight="bold" textAnchor="middle" fill={m.textFill}>
                {m.id}
              </text>
            </g>
          ))}
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 mt-2 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-midnightblue inline-block" />
            <span className="font-bold text-midnightblue">섹션 1</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-pastelblue inline-block" />
            <span className="font-bold text-midnightblue">섹션 2</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-deepnavy inline-block" />
            <span className="font-bold text-midnightblue">섹션 3</span>
          </div>
        </div>
      </div>

      {/* 설치 특이사항 */}
      <div className="bg-lightgray p-4 text-xs space-y-2 mb-8 sub-anim sub-delay-4">
        <div className="font-bold text-midnightblue">설치 특이사항</div>
        <p className="text-deepnavy/85 leading-relaxed">
          <span className="font-bold text-midnightblue">⑧ 아나돌 〈비지도 학습〉:</span> 독립실 내부 자연광을 암막으로 차단해 미디어 월의 색채 대비를 높입니다.
        </p>
        <p className="text-deepnavy/85 leading-relaxed">
          <span className="font-bold text-midnightblue">⑨ 카텔란 〈코미디언〉:</span> 우측 독립실 동쪽 벽면 바닥에서 150cm 높이에 단독 설치하고 핀 조명으로 비추며 3일마다 새 바나나로 교체해 부패 과정을 기록합니다.
        </p>
      </div>
    </section>
  );
}
