import React, { useEffect, useMemo, useState } from 'react';
import { schoolInfo, parentInfo, roomsData } from './data/schoolData';
import { fetchTourContent } from './services/tourService';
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

  const [tourData, setTourData] = useState({
    school: schoolInfo,
    parent: parentInfo,
    rooms: roomsData,
  });

  useEffect(() => {
    let active = true;
    fetchTourContent().then((nextData) => {
      if (!active) return;
      setTourData(nextData);
      setCurrentRoomIndex((prev) =>
        nextData.rooms.length > 0 ? Math.min(prev, nextData.rooms.length - 1) : 0
      );
    });
    return () => {
      active = false;
    };
  }, []);

  const totalHotspots = useMemo(
    () => tourData.rooms.reduce((acc, room) => acc + (room.hotspots?.length || 0), 0),
    [tourData.rooms]
  );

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
          school={tourData.school}
          onStart={() => setScreen('tour')}
          onOpenParentZone={handleOpenParentZone}
        />
      )}

      {screen === 'tour' && (
        <TourScreen
          rooms={tourData.rooms}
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
          school={tourData.school}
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
        school={tourData.school}
        parentInfo={tourData.parent}
      />
    </>
  );
}