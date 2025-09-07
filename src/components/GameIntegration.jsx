import { useState } from 'react'
import { Gamepad2, Users, Trophy, Settings, Play, Pause, Square, Volume2, VolumeX } from 'lucide-react'

const GameIntegration = ({ channelId, onClose }) => {
  const [gameState, setGameState] = useState('idle') // idle, playing, paused
  const [players, setPlayers] = useState([
    { id: 1, name: 'Player1', score: 0, isReady: true },
    { id: 2, name: 'Player2', score: 0, isReady: false },
    { id: 3, name: 'Player3', score: 0, isReady: true },
  ])
  const [gameSettings, setGameSettings] = useState({
    maxPlayers: 4,
    gameMode: 'competitive',
    difficulty: 'medium',
    soundEnabled: true
  })

  const handleStartGame = () => {
    setGameState('playing')
    // Here you would integrate with your actual game
    console.log('Starting game in channel:', channelId)
  }

  const handlePauseGame = () => {
    setGameState('paused')
  }

  const handleStopGame = () => {
    setGameState('idle')
  }

  const toggleSound = () => {
    setGameSettings(prev => ({
      ...prev,
      soundEnabled: !prev.soundEnabled
    }))
  }

  const readyPlayers = players.filter(p => p.isReady).length

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg w-full max-w-4xl h-5/6 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Gamepad2 className="w-8 h-8 text-purple-400" />
            <div>
              <h2 className="text-xl font-bold text-white">Game Integration</h2>
              <p className="text-sm text-gray-400">Channel: #{channelId}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            ×
          </button>
        </div>

        <div className="flex-1 flex">
          {/* Game Area */}
          <div className="flex-1 p-4">
            <div className="h-full bg-gray-900 rounded-lg border border-gray-700 flex items-center justify-center">
              {gameState === 'idle' ? (
                <div className="text-center">
                  <Gamepad2 className="w-24 h-24 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Ready to Play?</h3>
                  <p className="text-gray-400 mb-6">
                    {readyPlayers} of {gameSettings.maxPlayers} players ready
                  </p>
                  <button
                    onClick={handleStartGame}
                    disabled={readyPlayers < 2}
                    className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium text-white transition-colors flex items-center gap-2 mx-auto"
                  >
                    <Play className="w-5 h-5" />
                    Start Game
                  </button>
                </div>
              ) : gameState === 'playing' ? (
                <div className="w-full h-full relative">
                  {/* Game Canvas/Area would go here */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-blue-900 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <h3 className="text-2xl font-bold mb-4">Your Game Here</h3>
                      <p className="text-lg">Integrate your game component in this area</p>
                    </div>
                  </div>
                  
                  {/* Game Controls */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button
                      onClick={handlePauseGame}
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <Pause className="w-5 h-5 text-white" />
                    </button>
                    <button
                      onClick={handleStopGame}
                      className="p-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                    >
                      <Square className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <Pause className="w-24 h-24 text-yellow-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Game Paused</h3>
                  <button
                    onClick={handleStartGame}
                    className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-medium text-white transition-colors flex items-center gap-2 mx-auto"
                  >
                    <Play className="w-5 h-5" />
                    Resume Game
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80 border-l border-gray-700 p-4 space-y-4">
            {/* Players */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Players ({players.length}/{gameSettings.maxPlayers})
              </h3>
              <div className="space-y-2">
                {players.map(player => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-3 bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {player.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{player.name}</p>
                        <p className="text-xs text-gray-400">Score: {player.score}</p>
                      </div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                      player.isReady ? 'bg-green-500' : 'bg-gray-500'
                    }`}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leaderboard */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Leaderboard
              </h3>
              <div className="space-y-2">
                {players
                  .sort((a, b) => b.score - a.score)
                  .map((player, index) => (
                    <div
                      key={player.id}
                      className="flex items-center justify-between p-2 bg-gray-700 rounded-lg"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-yellow-400 font-bold">#{index + 1}</span>
                        <span className="text-white">{player.name}</span>
                      </div>
                      <span className="text-blue-400 font-semibold">{player.score}</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Game Settings */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Settings
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Max Players
                  </label>
                  <select
                    value={gameSettings.maxPlayers}
                    onChange={(e) => setGameSettings(prev => ({
                      ...prev,
                      maxPlayers: parseInt(e.target.value)
                    }))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  >
                    <option value={2}>2 Players</option>
                    <option value={4}>4 Players</option>
                    <option value={8}>8 Players</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Game Mode
                  </label>
                  <select
                    value={gameSettings.gameMode}
                    onChange={(e) => setGameSettings(prev => ({
                      ...prev,
                      gameMode: e.target.value
                    }))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
                  >
                    <option value="competitive">Competitive</option>
                    <option value="cooperative">Cooperative</option>
                    <option value="casual">Casual</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-300">Sound</span>
                  <button
                    onClick={toggleSound}
                    className={`p-2 rounded-lg transition-colors ${
                      gameSettings.soundEnabled
                        ? 'bg-green-600 hover:bg-green-700'
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  >
                    {gameSettings.soundEnabled ? (
                      <Volume2 className="w-4 h-4 text-white" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameIntegration
