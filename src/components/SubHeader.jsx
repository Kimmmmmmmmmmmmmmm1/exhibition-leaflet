export default function SubHeader({ onNavigate, onOpenDrawer }) {
  return (
    <header className="sticky top-0 z-40 bg-purewhite/95 backdrop-blur-sm px-5 py-1.5 pt-[max(0.375rem,env(safe-area-inset-top))] flex items-center justify-between">
      <button
        type="button"
        onClick={() => onNavigate('main')}
        className="flex items-center gap-1.5 min-h-[44px] px-2 -ml-2 text-xs font-bold text-midnightblue hover:text-deepnavy transition-colors cursor-pointer"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
        </svg>
        <span>HOME</span>
      </button>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onNavigate('list')}
          className="min-h-[44px] px-2.5 flex items-center text-xs font-bold text-deepnavy/70 hover:text-midnightblue transition-colors cursor-pointer"
        >
          전시품 목록
        </button>
        <button
          type="button"
          onClick={onOpenDrawer}
          className="flex items-center gap-1.5 min-h-[44px] px-2.5 -mr-2.5 text-xs font-bold text-midnightblue hover:text-deepnavy transition-colors cursor-pointer"
        >
          <span>전시구성</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
