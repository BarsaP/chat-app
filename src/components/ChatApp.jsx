import { useState, useEffect } from 'react'
import { useChat } from '../context/ChatContext'
import ServerSidebar from './ServerSidebar'
import ChannelSidebar from './ChannelSidebar'
import ChatArea from './ChatArea'
import UserSidebar from './UserSidebar'
import { Menu, X, Gamepad2, Users, MessageSquare } from 'lucide-react'

const ChatApp = ({ user, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [userSidebarOpen, setUserSidebarOpen] = useState(true)
  const [selectedServer, setSelectedServer] = useState(null)
  const [selectedChannel, setSelectedChannel] = useState(null)
  const [showGameOptions, setShowGameOptions] = useState(false)

  const { isConnected } = useChat()

  useEffect(() => {
    // Set default server and channel on first load
    if (!selectedServer) {
      setSelectedServer('general')
      setSelectedChannel('general')
    }
  }, [])

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
  const toggleUserSidebar = () => setUserSidebarOpen(!userSidebarOpen)

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Server Sidebar */}
      <div className={`${sidebarOpen ? 'w-16' : 'w-0'} transition-all duration-300 overflow-hidden bg-gray-800 border-r border-gray-700`}>
        <ServerSidebar 
          selectedServer={selectedServer}
          onServerSelect={setSelectedServer}
          isOpen={sidebarOpen}
        />
      </div>

      {/* Channel Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 overflow-hidden bg-gray-800 border-r border-gray-700`}>
        <ChannelSidebar 
          selectedServer={selectedServer}
          selectedChannel={selectedChannel}
          onChannelSelect={setSelectedChannel}
          onShowGameOptions={() => setShowGameOptions(true)}
          isOpen={sidebarOpen}
        />
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-14 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleSidebar}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            
            <div className="flex items-center gap-2">
              <MessageSquare size={20} className="text-gray-400" />
              <span className="font-semibold">
                {selectedChannel ? `# ${selectedChannel}` : 'Select a channel'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Connection Status */}
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm text-gray-400">
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>

            {/* Game Options */}
            <button
              onClick={() => setShowGameOptions(true)}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
              title="Start Game"
            >
              <Gamepad2 size={20} />
            </button>

            {/* User Menu */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>
              <span className="text-sm font-medium">{user?.name}</span>
              <button
                onClick={onLogout}
                className="p-1 hover:bg-gray-700 rounded transition-colors"
                title="Logout"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Chat Content */}
        <div className="flex-1 flex">
          <div className="flex-1">
            <ChatArea 
              selectedChannel={selectedChannel}
              selectedServer={selectedServer}
              user={user}
            />
          </div>

          {/* User Sidebar */}
          {userSidebarOpen && (
            <div className="w-64 bg-gray-800 border-l border-gray-700">
              <UserSidebar 
                selectedChannel={selectedChannel}
                onToggle={toggleUserSidebar}
              />
            </div>
          )}
        </div>
      </div>

      {/* Game Options Modal */}
      {showGameOptions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-96">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Start a Game</h3>
              <button
                onClick={() => setShowGameOptions(false)}
                className="p-1 hover:bg-gray-700 rounded"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-3">
              <button className="w-full p-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                <Gamepad2 className="inline mr-2" size={20} />
                Your Custom Game
              </button>
              <button className="w-full p-3 bg-green-600 hover:bg-green-700 rounded-lg transition-colors">
                <Users className="inline mr-2" size={20} />
                Multiplayer Game
              </button>
              <button className="w-full p-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors">
                <MessageSquare className="inline mr-2" size={20} />
                Chat Game
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChatApp

