import { useState } from 'react'
import { Hash, Plus, Users, Gamepad2, Settings, Mic, Headphones } from 'lucide-react'

const ChannelSidebar = ({ selectedServer, selectedChannel, onChannelSelect, onShowGameOptions, isOpen }) => {
  const [channels, setChannels] = useState({
    general: [
      { id: 'general', name: 'general', type: 'text' },
      { id: 'announcements', name: 'announcements', type: 'text' },
      { id: 'random', name: 'random', type: 'text' },
    ],
    gaming: [
      { id: 'gaming-general', name: 'general', type: 'text' },
      { id: 'game-lobby', name: 'game-lobby', type: 'text' },
      { id: 'voice-chat', name: 'Voice Chat', type: 'voice' },
    ],
    dev: [
      { id: 'dev-general', name: 'general', type: 'text' },
      { id: 'help', name: 'help', type: 'text' },
      { id: 'showcase', name: 'showcase', type: 'text' },
    ],
    music: [
      { id: 'music-general', name: 'general', type: 'text' },
      { id: 'music-share', name: 'music-share', type: 'text' },
    ]
  })

  const [showAddChannel, setShowAddChannel] = useState(false)
  const [newChannelName, setNewChannelName] = useState('')
  const [newChannelType, setNewChannelType] = useState('text')

  const currentChannels = channels[selectedServer] || []

  const handleAddChannel = () => {
    if (newChannelName.trim()) {
      const newChannel = {
        id: `${selectedServer}-${newChannelName.toLowerCase()}`,
        name: newChannelName.toLowerCase(),
        type: newChannelType
      }
      
      setChannels(prev => ({
        ...prev,
        [selectedServer]: [...(prev[selectedServer] || []), newChannel]
      }))
      
      setNewChannelName('')
      setShowAddChannel(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="h-full flex flex-col bg-gray-800">
      {/* Server Header */}
      <div className="p-4 border-b border-gray-700">
        <h2 className="font-bold text-lg capitalize">{selectedServer}</h2>
      </div>

      {/* Channels */}
      <div className="flex-1 overflow-y-auto">
        {/* Text Channels */}
        <div className="p-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Text Channels
            </span>
            <button
              onClick={() => setShowAddChannel(true)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
          
          <div className="space-y-1">
            {currentChannels
              .filter(channel => channel.type === 'text')
              .map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => onChannelSelect(channel.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-left transition-colors ${
                    selectedChannel === channel.id
                      ? 'bg-gray-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Hash size={16} />
                  <span>{channel.name}</span>
                </button>
              ))}
          </div>
        </div>

        {/* Voice Channels */}
        <div className="p-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Voice Channels
            </span>
          </div>
          
          <div className="space-y-1">
            {currentChannels
              .filter(channel => channel.type === 'voice')
              .map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => onChannelSelect(channel.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-left transition-colors ${
                    selectedChannel === channel.id
                      ? 'bg-gray-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  <Mic size={16} />
                  <span>{channel.name}</span>
                </button>
              ))}
          </div>
        </div>

        {/* Game Channels */}
        <div className="p-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Game Channels
            </span>
            <button
              onClick={onShowGameOptions}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
          
          <div className="space-y-1">
            <button
              onClick={onShowGameOptions}
              className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-left text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
            >
              <Gamepad2 size={16} />
              <span>Start Game</span>
            </button>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-semibold">
            U
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium">Username</div>
            <div className="text-xs text-gray-400">Online</div>
          </div>
          <div className="flex gap-1">
            <button className="p-1 hover:bg-gray-700 rounded transition-colors">
              <Mic size={16} />
            </button>
            <button className="p-1 hover:bg-gray-700 rounded transition-colors">
              <Headphones size={16} />
            </button>
            <button className="p-1 hover:bg-gray-700 rounded transition-colors">
              <Settings size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Add Channel Modal */}
      {showAddChannel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-80">
            <h3 className="text-lg font-semibold mb-4">Create Channel</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Channel Name</label>
                <input
                  type="text"
                  value={newChannelName}
                  onChange={(e) => setNewChannelName(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter channel name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Channel Type</label>
                <select
                  value={newChannelType}
                  onChange={(e) => setNewChannelType(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="text">Text Channel</option>
                  <option value="voice">Voice Channel</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddChannel(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddChannel}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChannelSidebar

