import { useEffect } from 'react';

export default function MenuDrawer({ isOpen, onClose, onNavigate, onSelectSection }) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const handleNav = (view, sectionTab = null) => {
    if (sectionTab !== null) {
      onSelectSection(sectionTab);
      onNavigate(view, sectionTab);
    } else {
      onNavigate(view);
    }
    onClose();
  };

  const navItems = [
    { label: '00. HOME', action: () => handleNav('main'), delay: '0.09s' },
    { label: '01. 전시 소개 및 서문', action: () => handleNav('structure', 0), delay: '0.13s' },
    { label: '02. 섹션 1 · 붓과 자를 버리다', action: () => handleNav('structure', 1), delay: '0.17s' },
    { label: '03. 섹션 2 · 통제를 포기하다', action: () => handleNav('structure', 2), delay: '0.21s' },
    { label: '04. 섹션 3 · 인간 너머의 창작자', action: () => handleNav('structure', 3), delay: '0.25s' },
    { label: '05. 전시품 목록 (9점 전체)', action: () => handleNav('list'), delay: '0.29s' },
    { label: '06. 전시장 2 도면 및 동선', action: () => handleNav('floorplan'), delay: '0.33s' },
    { label: '07. 연계 프로그램 안내', action: () => handleNav('structure', 4), delay: '0.37s' },
  ];

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`menu-drawer fixed inset-0 z-50 bg-deepnavy/50 flex justify-end ${
        isOpen ? 'open' : ''
      }`}
    >
      <div className="menu-drawer-panel w-[290px] max-w-[85vw] h-full bg-purewhite p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between overflow-y-auto">
        <div>
          <div
            className="flex items-center justify-between pb-4 mb-5 bg-lightgray px-3 py-1.5 drawer-item"
            style={{ animationDelay: '0.05s' }}
          >
            <span className="text-xs font-extrabold tracking-wider text-midnightblue">
              EXHIBITION GUIDE
            </span>
            <button
              type="button"
              aria-label="메뉴 닫기"
              onClick={onClose}
              className="text-sm font-bold text-deepnavy min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
          </div>

          <nav className="space-y-1.5 text-xs font-bold">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                style={{ animationDelay: item.delay }}
                className="drawer-item w-full text-left min-h-[44px] py-3 px-3.5 bg-lightgray hover:bg-midnightblue hover:text-purewhite transition-colors cursor-pointer flex items-center"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
