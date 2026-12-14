import { useEffect, useState } from 'react';
import MainView from './components/MainView';
import SubHeader from './components/SubHeader';
import ObjectListView from './components/ObjectListView';
import StructureView from './components/StructureView';
import DetailView from './components/DetailView';
import FloorPlanView from './components/FloorPlanView';
import MenuDrawer from './components/MenuDrawer';

function parseLocationHash() {
  const raw = window.location.hash.replace(/^#/, '');
  const [viewPart, paramPart] = raw.split('/');
  const num = Number(paramPart);

  if (viewPart === 'detail' && Number.isInteger(num) && num >= 1) {
    return { view: 'detail', sectionTab: 0, selectedWorkId: num };
  }
  if (viewPart === 'structure') {
    const tab = Number.isInteger(num) && num >= 0 && num <= 4 ? num : 0;
    return { view: 'structure', sectionTab: tab, selectedWorkId: 1 };
  }
  if (viewPart === 'list' || viewPart === 'floorplan') {
    return { view: viewPart, sectionTab: 0, selectedWorkId: 1 };
  }
  return { view: 'main', sectionTab: 0, selectedWorkId: 1 };
}

function buildHash({ view, sectionTab, selectedWorkId }) {
  if (view === 'detail') return `#detail/${selectedWorkId}`;
  if (view === 'structure') return `#structure/${sectionTab}`;
  if (view === 'list' || view === 'floorplan') return `#${view}`;
  return '#main';
}

export default function App() {
  const [initial] = useState(() => parseLocationHash());
  const [view, setView] = useState(initial.view);
  const [sectionTab, setSectionTab] = useState(initial.sectionTab);
  const [selectedWorkId, setSelectedWorkId] = useState(initial.selectedWorkId);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const commitHistory = (nextState) => {
    const nextHash = buildHash(nextState);
    if (window.location.hash !== nextHash) {
      window.history.pushState(nextState, '', nextHash);
    }
  };

  useEffect(() => {
    const current = { view, sectionTab, selectedWorkId };
    window.history.replaceState(current, '', buildHash(current));

    const handlePopState = (e) => {
      const next = e.state?.view ? e.state : parseLocationHash();
      setView(next.view);
      setSectionTab(next.sectionTab ?? 0);
      setSelectedWorkId(next.selectedWorkId ?? 1);
      setDrawerOpen(false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = (nextView, nextSectionTab = sectionTab) => {
    setView(nextView);
    if (nextView === 'structure') {
      setSectionTab(nextSectionTab);
    }
    commitHistory({
      view: nextView,
      sectionTab: nextView === 'structure' ? nextSectionTab : sectionTab,
      selectedWorkId,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSectionTab = (tab) => {
    setSectionTab(tab);
    commitHistory({ view: 'structure', sectionTab: tab, selectedWorkId });
  };

  const openDetail = (id) => {
    setSelectedWorkId(id);
    setView('detail');
    commitHistory({ view: 'detail', sectionTab, selectedWorkId: id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-[430px] mx-auto min-h-screen bg-purewhite flex flex-col relative">
      {view !== 'main' && (
        <SubHeader onNavigate={navigate} onOpenDrawer={() => setDrawerOpen(true)} />
      )}

      {view === 'main' && (
        <MainView
          onNavigate={navigate}
          onOpenDetail={openDetail}
        />
      )}

      {view === 'list' && (
        <ObjectListView onNavigate={navigate} onOpenDetail={openDetail} />
      )}

      {view === 'structure' && (
        <StructureView
          activeTab={sectionTab}
          onSelectTab={handleSelectSectionTab}
          onOpenDetail={openDetail}
        />
      )}

      {view === 'detail' && (
        <DetailView
          workId={selectedWorkId}
          onSelectWork={openDetail}
          onNavigate={navigate}
        />
      )}

      {view === 'floorplan' && <FloorPlanView onOpenDetail={openDetail} />}

      <MenuDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigate}
        onSelectSection={setSectionTab}
      />
    </div>
  );
}
