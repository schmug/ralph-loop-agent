import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PlayedCard } from './components/PlayedCard';
import { DrawPile } from './components/DrawPile';
import { DiscardPile } from './components/DiscardPile';
import { useTimeTracker } from './lib/use-time-tracker';

function App() {
  const [wakeHour, setWakeHour] = useState(7);
  const [sleepHour, setSleepHour] = useState(23);
  const [showSettings, setShowSettings] = useState(false);

  const { gameState, completeCurrentCard, skipToCard, regenerateDay } = useTimeTracker(
    wakeHour,
    sleepHour
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">
              🎴 Card Game Time Blocker
            </h1>
            <p className="text-gray-300">
              Daily Seed: <span className="font-mono text-purple-400">{gameState.schedule.seed}</span>
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              ⚙️ Settings
            </button>
            <button
              onClick={regenerateDay}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
            >
              🔄 New Day
            </button>
          </div>
        </div>

        {/* Settings panel */}
        {showSettings && (
          <div className="mt-4 p-4 bg-gray-800 rounded-lg">
            <div className="grid grid-cols-2 gap-4 max-w-md">
              <div>
                <label className="block text-white text-sm mb-2">Wake Time</label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={wakeHour}
                  onChange={(e) => setWakeHour(parseInt(e.target.value))}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded"
                />
              </div>
              <div>
                <label className="block text-white text-sm mb-2">Sleep Time</label>
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={sleepHour}
                  onChange={(e) => setSleepHour(parseInt(e.target.value))}
                  className="w-full px-3 py-2 bg-gray-700 text-white rounded"
                />
              </div>
            </div>
            <button
              onClick={() => {
                regenerateDay();
                setShowSettings(false);
              }}
              className="mt-4 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Apply & Regenerate
            </button>
          </div>
        )}
      </div>

      {/* Main game area */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Draw pile (left) */}
          <div className="flex justify-center">
            <DrawPile
              cards={gameState.schedule.drawPile}
              onDrawCard={skipToCard}
            />
          </div>

          {/* Current card (center) */}
          <div className="flex justify-center">
            <AnimatePresence mode="wait">
              {gameState.currentCard ? (
                <PlayedCard
                  key={gameState.currentCard.id}
                  card={gameState.currentCard}
                  currentTime={gameState.currentTime}
                  isTransitioning={gameState.isTransitioning}
                />
              ) : (
                <div className="text-white text-center">
                  <h2 className="text-2xl font-bold mb-4">Day Complete!</h2>
                  <p className="text-gray-300 mb-6">
                    You've completed all your time blocks for today.
                  </p>
                  <button
                    onClick={regenerateDay}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                  >
                    Start New Day
                  </button>
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Discard pile (right) */}
          <div className="flex justify-center">
            <DiscardPile cards={gameState.schedule.discardedCards} />
          </div>
        </div>

        {/* Progress stats */}
        <div className="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="bg-gray-800/50 p-4 rounded-lg text-center">
            <div className="text-3xl font-bold text-purple-400">
              {gameState.schedule.discardedCards.length}
            </div>
            <div className="text-gray-300 text-sm mt-1">Completed</div>
          </div>
          <div className="bg-gray-800/50 p-4 rounded-lg text-center">
            <div className="text-3xl font-bold text-blue-400">
              {gameState.schedule.playedCards.length}
            </div>
            <div className="text-gray-300 text-sm mt-1">Active</div>
          </div>
          <div className="bg-gray-800/50 p-4 rounded-lg text-center">
            <div className="text-3xl font-bold text-yellow-400">
              {gameState.schedule.drawPile.length}
            </div>
            <div className="text-gray-300 text-sm mt-1">Remaining</div>
          </div>
        </div>

        {/* Quick actions */}
        {gameState.currentCard && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={completeCurrentCard}
              className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-bold"
            >
              ✓ Complete Current Card
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto mt-12 text-center text-gray-400 text-sm">
        <p>🐰 Task Rabbit Time Blocker • Using the Ralph Wiggum Technique</p>
        <p className="mt-2">Each card = 45 minutes focus + 15 minutes transition</p>
      </div>
    </div>
  );
}

export default App;
