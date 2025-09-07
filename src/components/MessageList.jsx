import { useState } from 'react'
import { format } from 'date-fns'
import { MoreVertical, Reply, Edit, Trash2, Flag } from 'lucide-react'

const MessageList = ({ messages, currentUser }) => {
  const [hoveredMessage, setHoveredMessage] = useState(null)
  const [showMessageMenu, setShowMessageMenu] = useState(null)

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now - date) / (1000 * 60 * 60)
    
    if (diffInHours < 24) {
      return format(date, 'HH:mm')
    } else if (diffInHours < 24 * 7) {
      return format(date, 'EEE HH:mm')
    } else {
      return format(date, 'MMM dd, yyyy')
    }
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24))
    
    if (diffInDays === 0) {
      return 'Today'
    } else if (diffInDays === 1) {
      return 'Yesterday'
    } else {
      return format(date, 'EEEE, MMMM do, yyyy')
    }
  }

  const groupMessagesByDate = (messages) => {
    const groups = {}
    messages.forEach(message => {
      const date = new Date(message.timestamp).toDateString()
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(message)
    })
    return groups
  }

  const messageGroups = groupMessagesByDate(messages)

  return (
    <div className="p-4 space-y-4">
      {Object.entries(messageGroups).map(([date, dateMessages]) => (
        <div key={date}>
          {/* Date Separator */}
          <div className="flex items-center my-4">
            <div className="flex-1 h-px bg-gray-700"></div>
            <span className="px-3 py-1 text-xs font-medium text-gray-400 bg-gray-800 rounded-full">
              {formatDate(dateMessages[0].timestamp)}
            </span>
            <div className="flex-1 h-px bg-gray-700"></div>
          </div>

          {/* Messages for this date */}
          {dateMessages.map((message, index) => {
            const prevMessage = index > 0 ? dateMessages[index - 1] : null
            const showAvatar = !prevMessage || 
              prevMessage.user.id !== message.user.id || 
              (new Date(message.timestamp) - new Date(prevMessage.timestamp)) > 5 * 60 * 1000 // 5 minutes

            return (
              <div
                key={message.id || index}
                className={`group flex gap-3 px-4 py-1 hover:bg-gray-800/50 transition-colors ${
                  showAvatar ? 'mt-4' : 'mt-1'
                }`}
                onMouseEnter={() => setHoveredMessage(message.id || index)}
                onMouseLeave={() => setHoveredMessage(null)}
              >
                {/* Avatar */}
                <div className={`flex-shrink-0 ${showAvatar ? 'w-10 h-10' : 'w-0 h-0'}`}>
                  {showAvatar && (
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {message.user.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                  )}
                </div>

                {/* Message Content */}
                <div className="flex-1 min-w-0">
                  {showAvatar && (
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-semibold text-white">
                        {message.user.name}
                      </span>
                      <span className="text-xs text-gray-400">
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                  )}

                  <div className="text-gray-100 leading-relaxed">
                    {message.content}
                  </div>

                  {/* Message Actions */}
                  {hoveredMessage === (message.id || index) && (
                    <div className="flex items-center gap-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setShowMessageMenu(message.id || index)}
                        className="p-1 hover:bg-gray-700 rounded transition-colors"
                      >
                        <MoreVertical size={16} className="text-gray-400" />
                      </button>
                      
                      <button className="p-1 hover:bg-gray-700 rounded transition-colors">
                        <Reply size={16} className="text-gray-400" />
                      </button>
                    </div>
                  )}

                  {/* Message Menu */}
                  {showMessageMenu === (message.id || index) && (
                    <div className="absolute bg-gray-800 border border-gray-700 rounded-lg shadow-lg py-1 z-10">
                      <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2">
                        <Reply size={14} />
                        Reply
                      </button>
                      {message.user.id === currentUser?.id && (
                        <>
                          <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2">
                            <Edit size={14} />
                            Edit
                          </button>
                          <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2 text-red-400">
                            <Trash2 size={14} />
                            Delete
                          </button>
                        </>
                      )}
                      <button className="w-full px-3 py-2 text-left text-sm hover:bg-gray-700 flex items-center gap-2 text-red-400">
                        <Flag size={14} />
                        Report
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default MessageList

