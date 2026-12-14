import { artworks, sectionContents } from '../data/exhibitionData';
import ArtworkImage from './ArtworkImage';

export default function StructureView({ activeTab, onSelectTab, onOpenDetail }) {
  const content = sectionContents[activeTab] || sectionContents[0];

  return (
    <section className="flex-1 flex flex-col bg-purewhite px-5 py-5">
      <div className="space-y-3.5 mb-5">
        <div className="sub-anim sub-delay-1">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-midnightblue/75 mb-1.5">
            <span className="w-[3px] h-3 bg-pastelblue inline-block" />
            <span>주제</span>
          </div>
          <div className="w-full py-2.5 px-3 bg-lightgray text-center text-xs font-bold text-midnightblue">
            통제 밖의 창작: 의도와 우연이 충돌할 때
          </div>
        </div>

        <div className="sub-anim sub-delay-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-midnightblue/75 mb-1.5">
            <span className="w-[3px] h-3 bg-pastelblue inline-block" />
            <span>소주제</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {sectionContents.slice(0, 3).map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectTab(sec.id)}
                className={`min-h-[44px] py-2.5 px-1.5 text-[11px] font-bold truncate transition-colors cursor-pointer ${
                  activeTab === sec.id
                    ? 'bg-midnightblue text-purewhite'
                    : 'bg-lightgray text-deepnavy'
                }`}
              >
                {sec.tabLabel}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1.5 mt-1.5">
            {sectionContents.slice(3, 5).map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectTab(sec.id)}
                className={`min-h-[44px] py-2.5 px-2 text-[11px] font-bold truncate transition-colors cursor-pointer ${
                  activeTab === sec.id
                    ? 'bg-midnightblue text-purewhite'
                    : 'bg-lightgray text-deepnavy'
                }`}
              >
                {sec.tabLabel}
              </button>
            ))}
          </div>
        </div>

        {content.workIds?.length > 0 && (
          <div className="sub-anim sub-delay-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-midnightblue/75 mb-1.5">
              <span className="w-[3px] h-3 bg-pastelblue inline-block" />
              <span>전시품 바로가기</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {content.workIds.map((id) => {
                const work = artworks.find((item) => item.id === id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onOpenDetail(id)}
                    className="group py-2.5 px-2 bg-lightgray hover:bg-midnightblue hover:text-purewhite transition-colors text-center cursor-pointer flex flex-col items-center"
                  >
                    <div className="text-xs font-extrabold">{id}</div>
                    {work && (
                      <div className="w-full aspect-square bg-purewhite/75 p-1 overflow-hidden my-1.5 flex items-center justify-center">
                        <ArtworkImage
                          src={work.image}
                          fallback={work.fallback}
                          alt={work.shortTitle}
                          placeholderLabel={`0${work.id}. ${work.shortTitle}`}
                          lazy
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="w-full text-[10px] opacity-75 truncate">
                      {work ? work.shortTitle : ''}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 본문 설명 영역 */}
      <div
        key={activeTab}
        className="bg-lightgray/65 p-5 mb-10 text-[13.5px] leading-[1.82] text-deepnavy space-y-4 sub-anim sub-delay-4"
      >
        {content.image && (
          <div className="w-full overflow-hidden bg-lightgray">
            <img
              src={content.image}
              alt={content.imageAlt || content.heading}
              className="w-full h-auto object-cover block"
            />
          </div>
        )}

        <h3 className="text-[16px] font-extrabold text-midnightblue">{content.heading}</h3>

        {content.paragraphs?.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}

        {content.highlight && (
          <p className="font-bold text-midnightblue">{content.highlight}</p>
        )}

        {content.meta && (
          <div className="pt-3 bg-purewhite p-3.5 text-xs space-y-1.5 text-deepnavy/80">
            {content.meta.map((item) => (
              <div key={item.label}>
                <span className="font-bold text-midnightblue">{item.label}:</span> {item.value}
              </div>
            ))}
          </div>
        )}

        {content.steps && (
          <div className="space-y-2.5 text-xs">
            {content.steps.map((s) => (
              <div key={s.step} className="p-3.5 bg-purewhite">
                <div className="font-bold text-midnightblue mb-1">{s.step}</div>
                <p className="text-deepnavy/85">{s.desc}</p>
              </div>
            ))}
          </div>
        )}

        {content.footerNote && (
          <p className="text-xs text-deepnavy/80 pt-1">
            <span className="font-bold text-midnightblue">상시 관람:</span> {content.footerNote}
          </p>
        )}
      </div>
    </section>
  );
}
