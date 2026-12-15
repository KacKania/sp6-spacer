import React, { useState } from 'react';
import { schoolInfo, parentInfo, roomsData } from './data/schoolData';
import WelcomeScreen from './components/WelcomeScreen';
import TourScreen from './components/TourScreen';
import DiscoverySheet from './components/DiscoverySheet';
import FinishScreen from './components/FinishScreen';
import ParentZoneDrawer from './components/ParentZoneDrawer';

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [currentRoomIndex, setCurrentRoomIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [foundIds, setFoundIds] = useState([]);
  const [isParentOpen, setIsParentOpen] = useState(false);

  const totalHotspots = roomsData.reduce((acc, room) => acc + room.hotspots.length, 0);

  const handleCompleteHotspot = (hotspotId) => {
    setFoundIds((prev) => (prev.includes(hotspotId) ? prev : [...prev, hotspotId]));
  };

  const handleOpenParentZone = () => {
    setActiveHotspot(null);
    setIsParentOpen(true);
  };

  const handleRestart = () => {
    setFoundIds([]);
    setCurrentRoomIndex(0);
    setActiveHotspot(null);
    setScreen('welcome');
  };

  return (
    <>
      {screen === 'welcome' && (
        <WelcomeScreen
          school={schoolInfo}
          onStart={() => setScreen('tour')}
          onOpenParentZone={handleOpenParentZone}
        />
      )}

      {screen === 'tour' && (
        <TourScreen
          rooms={roomsData}
          currentRoomIndex={currentRoomIndex}
          onSelectRoom={setCurrentRoomIndex}
          foundIds={foundIds}
          totalHotspots={totalHotspots}
          onOpenHotspot={setActiveHotspot}
          onOpenParentZone={handleOpenParentZone}
          onFinish={() => setScreen('finish')}
        />
      )}

      {screen === 'finish' && (
        <FinishScreen
          school={schoolInfo}
          foundCount={foundIds.length}
          totalCount={totalHotspots}
          onRestart={handleRestart}
        />
      )}

      <DiscoverySheet
        hotspot={activeHotspot}
        isAlreadyEarned={activeHotspot ? foundIds.includes(activeHotspot.id) : false}
        onCompleteHotspot={handleCompleteHotspot}
        onClose={() => setActiveHotspot(null)}
      />

      <ParentZoneDrawer
        isOpen={isParentOpen}
        onClose={() => setIsParentOpen(false)}
        school={schoolInfo}
        parentInfo={parentInfo}
      />
    </>
  );
}