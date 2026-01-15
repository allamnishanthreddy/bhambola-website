import { useState } from 'react';
import { BookOpen, X, ChevronDown, ChevronUp } from 'lucide-react';

interface GameRulesProps {
  isOpen: boolean;
  onClose: () => void;
}

const GameRulesModal: React.FC<GameRulesProps> = ({ isOpen, onClose }) => {
  const [expandedSections, setExpandedSections] = useState<number[]>([0]);

  const toggleSection = (index: number) => {
    setExpandedSections((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const rules = [
    {
      title: '🎯 Objective',
      content: [
        'The goal is to complete your hand by playing all your cards before other players.',
        'The first player to empty their hand wins the round.',
        'The game continues until a player reaches the winning score.',
      ],
    },
    {
      title: '👥 Players & Setup',
      content: [
        '2-8 players can participate in a single game.',
        'Each player receives an equal number of cards.',
        'A designated dealer shuffles and distributes cards fairly.',
        'The player to the left of the dealer starts the game.',
      ],
    },
    {
      title: '🃏 Card Values & Ranking',
      content: [
        'Number cards (2-10) carry their face value.',
        'Face cards (J, Q, K) are worth 10 points each.',
        'Aces can be high (11) or low (1) based on game situation.',
        'Special action cards have unique powers (see below).',
      ],
    },
    {
      title: '🎮 Turn Structure',
      content: [
        'Players take turns in clockwise order.',
        'On your turn, you must play a card that matches the current card\'s suit or rank.',
        'If you cannot play, draw a card from the deck.',
        'You can only play one card per turn unless using special cards.',
      ],
    },
    {
      title: '⚡ Special Cards & Actions',
      content: [
        'Skip Card: The next player loses their turn.',
        'Reverse Card: Changes the direction of play.',
        'Draw Two: The next player draws two cards and forfeits their turn.',
        'Wild Card: Can be played on any suit. You declare the new suit.',
        'Wild Draw Four: Choose suit and make next player draw four cards.',
      ],
    },
    {
      title: '🏆 Winning the Game',
      content: [
        'Declare "BHAMBOLA!" when you have one card left.',
        'First player to score 500 points wins the game.',
        'Points are calculated from cards left in other players\' hands.',
        'In case of a tie, play an additional tie-breaker round.',
      ],
    },
    {
      title: '🤖 AI Assistance',
      content: [
        'AI automatically plays when you are inactive for 30 seconds.',
        'AI follows the same rules as human players.',
        'You can disable AI auto-play in settings.',
        'AI never cheats - all decisions are transparent.',
      ],
    },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-hidden border border-gray-700 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-primary-red to-primary-dark p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BookOpen className="h-8 w-8 text-white" />
            <div>
              <h2 className="text-2xl font-bold text-white">Game Rules</h2>
              <p className="text-white/70 text-sm">Everything you need to know</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 transition-colors group"
          >
            <X className="h-6 w-6 text-white group-hover:rotate-90 transition-transform" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(85vh-100px)] p-6 space-y-4">
          {/* Quick Start */}
          <div className="bg-accent-gold/10 border border-accent-gold/30 rounded-xl p-4 mb-6">
            <h3 className="text-accent-gold font-bold mb-2">🚀 Quick Start</h3>
            <p className="text-gray-300 text-sm">
              New to BHAMBOLA? Start with the tutorial mode to learn the basics, 
              then join a public game to test your skills!
            </p>
          </div>

          {/* Rules List */}
          {rules.map((rule, index) => (
            <div
              key={index}
              className="border border-gray-700 rounded-xl overflow-hidden hover:border-primary-red/50 transition-colors"
            >
              <button
                onClick={() => toggleSection(index)}
                className="w-full flex items-center justify-between p-4 bg-gray-800/50 hover:bg-gray-800 transition-colors"
              >
                <span className="font-semibold text-white">{rule.title}</span>
                {expandedSections.includes(index) ? (
                  <ChevronUp className="h-5 w-5 text-primary-red" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                )}
              </button>
              {expandedSections.includes(index) && (
                <div className="p-4 bg-gray-900/50 border-t border-gray-700">
                  <ul className="space-y-3">
                    {rule.content.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3 text-gray-300 text-sm">
                        <span className="w-1.5 h-1.5 bg-primary-red rounded-full mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-900/95 backdrop-blur p-4 border-t border-gray-700 flex justify-center">
          <button onClick={onClose} className="btn-primary">
            Got It! Let's Play 🎮
          </button>
        </div>
      </div>
    </div>
  );
};

// Inline Rules Section for the main page
export const GameRulesInline: React.FC = () => {
  return (
    <section id="game-rules" className="py-20 bg-brand-dark relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary-red/5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <span className="text-primary-red font-semibold text-sm uppercase tracking-wider">
            Learn the Ropes
          </span>
          <h2 className="section-title mt-2">
            How to <span className="gradient-text">Play</span>
          </h2>
        </div>

        {/* Rules Preview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card">
            <div className="text-4xl mb-4">🎯</div>
            <h4 className="text-lg font-bold text-white mb-2">Objective</h4>
            <p className="text-gray-400 text-sm">Be the first to play all your cards and declare "BHAMBOLA!"</p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">🃏</div>
            <h4 className="text-lg font-bold text-white mb-2">Match Cards</h4>
            <p className="text-gray-400 text-sm">Play cards that match the current suit or rank</p>
          </div>
          <div className="card">
            <div className="text-4xl mb-4">⚡</div>
            <h4 className="text-lg font-bold text-white mb-2">Special Powers</h4>
            <p className="text-gray-400 text-sm">Use special cards to skip, reverse, or make others draw</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GameRulesModal;

