import { useState } from 'react'
import { Plus, Hash, Users, Gamepad2, Settings } from 'lucide-react'

const ServerSidebar = ({ selectedServer, onServerSelect, isOpen }) => {
  const [servers] = useState([
    { id: 'general', name: 'General', icon: '🌐', type: 'server' },
    { id: 'gaming', name: 'Gaming', icon: '🎮', type: 'server' },
    { id: 'dev', name: 'Development', icon: '💻', type: 'server' },
    { id: 'music', name: 'Music', icon: '🎵', type: 'server' },
  ])

  const [showAddServer, setShowAddServer] = useState(false)

  if (!isOpen) return null

  return (
    <div className="h-full flex flex-col bg-gray-800">
      {/* Server List */}
      <div className="flex-1 p-2 space-y-2">
        {servers.map((server) => (
          <button
            key={server.id}
            onClick={() => onServerSelect(server.id)}
            className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-200 ${
              selectedServer === server.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
            }`}
            title={server.name}
          >
            {server.icon}
          </button>
        ))}
        
        {/* Add Server Button */}
        <button
          onClick={() => setShowAddServer(true)}
          className="w-12 h-12 rounded-full bg-gray-700 hover:bg-green-600 flex items-center justify-center text-white transition-all duration-200"
          title="Add Server"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* User Avatar */}
      <div className="p-2">
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
          U
        </div>
      </div>

      {/* Add Server Modal */}
      {showAddServer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-80">
            <h3 className="text-lg font-semibold mb-4">Create Server</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Server Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter server name"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAddServer(false)}
                  className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddServer(false)}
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

export default ServerSidebar

