import { useState } from 'react'
import { Users, Circle, Mic, MicOff, Headphones, Settings, MessageSquare, Gamepad2 } from 'lucide-react'

const UserSidebar = ({ selectedChannel, onToggle }) => {
  const [users] = useState([
    { id: 1, name: 'Alice Johnson', status: 'online', role: 'Admin', isMuted: false, isDeafened: false },
    { id: 2, name: 'Bob Smith', status: 'online', role: 'Member', isMuted: true, isDeafened: false },
    { id: 3, name: 'Charlie Brown', status: 'away', role: 'Member', isMuted: false, isDeafened: false },
    { id: 4, name: 'Diana Prince', status: 'online', role: 'Moderator', isMuted: false, isDeafened: true },
    { id: 5, name: 'Eve Wilson', status: 'offline', role: 'Member', isMuted: false, isDeafened: false },
    { id: 6, name: 'Frank Miller', status: 'online', role: 'Member', isMuted: false, isDeafened: false },
  ])

  const [showUserMenu, setShowUserMenu] = useState(null)
  const [showDirectMessages, setShowDirectMessages] = useState(false)

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500'
      case 'away': return 'bg-yellow-500'
      case 'busy': return 'bg-red-500'
      case 'offline': return 'bg-gray-500'
      default: return 'bg-gray-500'
    }
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin': return 'text-red-400'
      case 'Moderator': return 'text-blue-400'
      case 'Member': return 'text-gray-400'
      default: return 'text-gray-400'
    }
  }

  const onlineUsers = users.filter(user => user.status === 'online')
  const awayUsers = users.filter(user => user.status === 'away')
  const offlineUsers = users.filter(user => user.status === 'offline')

  const UserItem = ({ user, showStatus = true }) => (
    <div
      className="flex items-center gap-3 p-2 hover:bg-gray-700 rounded-lg cursor-pointer group relative"
      onContextMenu={(e) => {
        e.preventDefault()
        setShowUserMenu(user.id)
      }}
    >
      <div className="relative">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
          {user.name.charAt(0)}
        </div>
        {showStatus && (
          <div className={`absolute -bottom-1 -right-1 w-3 h-3 ${getStatusColor(user.status)} rounded-full border-2 border-gray-800`}></div>
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-white truncate">
            {user.name}
          </span>
          {user.isMuted && <MicOff size={12} className="text-red-400" />}
          {user.isDeafened && <Headphones size={12} className="text-red-400" />}
        </div>
        <div className={`text-xs ${getRoleColor(user.role)}`}>
          {user.role}
        </div>
      </div>

      {/* User Menu */}
      {showUserMenu === user.id && (
        <div className="absolute right-0 top-0 bg-gray-800 border border-gray-700 rounded-lg shadow-lg py-1 z-10 min-w-48">
          <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2">
            <MessageSquare size={14} />
            Send Message
          </button>
          <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2">
            <Gamepad2 size={14} />
            Invite to Game
          </button>
          <div className="border-t border-gray-700 my-1"></div>
          <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2">
            <Settings size={14} />
            User Settings
          </button>
        </div>
      )}
    </div>
  )

  return (
    <div className="h-full flex flex-col bg-gray-800">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">Members</h3>
          <button
            onClick={onToggle}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
          >
            <Users size={16} />
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1">
          {onlineUsers.length} online, {users.length} total
        </p>
      </div>

      {/* Direct Messages Toggle */}
      <div className="p-2">
        <button
          onClick={() => setShowDirectMessages(!showDirectMessages)}
          className="w-full flex items-center gap-2 p-2 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <MessageSquare size={16} className="text-gray-400" />
          <span className="text-sm text-gray-300">Direct Messages</span>
        </button>
      </div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {/* Online Users */}
        {onlineUsers.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Circle size={8} className="text-green-500" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Online — {onlineUsers.length}
              </span>
            </div>
            <div className="space-y-1 mb-4">
              {onlineUsers.map(user => (
                <UserItem key={user.id} user={user} />
              ))}
            </div>
          </div>
        )}

        {/* Away Users */}
        {awayUsers.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Circle size={8} className="text-yellow-500" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Away — {awayUsers.length}
              </span>
            </div>
            <div className="space-y-1 mb-4">
              {awayUsers.map(user => (
                <UserItem key={user.id} user={user} />
              ))}
            </div>
          </div>
        )}

        {/* Offline Users */}
        {offlineUsers.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Circle size={8} className="text-gray-500" />
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                Offline — {offlineUsers.length}
              </span>
            </div>
            <div className="space-y-1">
              {offlineUsers.map(user => (
                <UserItem key={user.id} user={user} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Current User */}
      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
              U
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
          </div>
          
          <div className="flex-1">
            <div className="text-sm font-medium text-white">Username</div>
            <div className="text-xs text-gray-400">Online</div>
          </div>
          
          <div className="flex gap-1">
            <button className="p-1 hover:bg-gray-700 rounded transition-colors">
              <Mic size={16} className="text-gray-400" />
            </button>
            <button className="p-1 hover:bg-gray-700 rounded transition-colors">
              <Headphones size={16} className="text-gray-400" />
            </button>
            <button className="p-1 hover:bg-gray-700 rounded transition-colors">
              <Settings size={16} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserSidebar

