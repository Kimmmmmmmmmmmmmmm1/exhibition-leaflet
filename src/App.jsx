import { useState } from 'react';
import MainView from './components/MainView';
import SubHeader from './components/SubHeader';
import ObjectListView from './components/ObjectListView';
import StructureView from './components/StructureView';
import DetailView from './components/DetailView';
import FloorPlanView from './components/FloorPlanView';
import MenuDrawer from './components/MenuDrawer';

export default function App() {
  const [view, setView] = useState('main');
  const [sectionTab, setSectionTab] = useState(0);
  const [selectedWorkId, setSelectedWorkId] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigate = (nextView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDetail = (id) => {
    setSelectedWorkId(id);
    navigate('detail');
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
          onSelectTab={setSectionTab}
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
