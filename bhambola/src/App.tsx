import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TargetAudience from './components/TargetAudience';
import AIGameMaster from './components/AIGameMaster';
import GameRulesModal, { GameRulesInline } from './components/GameRules';
import CommunityEvents from './components/CommunityEvents';
import Footer from './components/Footer';

function App() {
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

  const scrollToEvents = () => {
    const element = document.getElementById('community-events');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToRules = () => {
    const element = document.getElementById('game-rules');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTileClick = (tile: string) => {
    console.log(`Clicked on ${tile}`);
  };

  return (
    <div className="min-h-screen bg-brand-dark">
      <Header
        onRulesClick={() => setIsRulesModalOpen(true)}
        onEventsClick={scrollToEvents}
        onMerchClick={() => console.log('Merchandise clicked')}
        onForumsClick={() => console.log('Forums clicked')}
      />

      <HeroSection />
      <TargetAudience onTileClick={handleTileClick} />
      <AIGameMaster />
      <GameRulesInline />
      <GameRulesModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
      />
      <CommunityEvents />
      <Footer />

      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button className="btn-primary flex items-center space-x-2 shadow-lg glow-red">
          <span>JOIN GAME</span>
        </button>
      </div>
    </div>
  );
}

export default App;

