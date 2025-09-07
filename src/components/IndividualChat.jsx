import { useState, useEffect } from 'react'
import { useChat } from '../context/ChatContext'
import { ArrowLeft, Phone, Video, MoreVertical, Smile, Paperclip, Send } from 'lucide-react'

const IndividualChat = ({ selectedUser, onBack, currentUser }) => {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const { sendMessage, socket } = useChat()

  useEffect(() => {
    if (selectedUser && socket) {
      // Join individual chat room
      socket.emit('joinIndividualChat', {
        userId: currentUser.id,
        targetUserId: selectedUser.id
      })

      // Listen for individual messages
      socket.on('individualMessage', (message) => {
        if (message.senderId === selectedUser.id || message.senderId === currentUser.id) {
          setMessages(prev => [...prev, message])
        }
      })

      return () => {
        socket.off('individualMessage')
      }
    }
  }, [selectedUser, socket, currentUser])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (message.trim() && selectedUser) {
      const messageData = {
        id: Date.now().toString(),
        content: message,
        senderId: currentUser.id,
        receiverId: selectedUser.id,
        timestamp: new Date().toISOString(),
        sender: currentUser
      }

      sendMessage(message, `dm_${currentUser.id}_${selectedUser.id}`, currentUser)
      setMessages(prev => [...prev, messageData])
      setMessage('')
    }
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="flex flex-col h-full bg-gray-900">
      {/* Header */}
      <div className="h-14 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
            {selectedUser.name?.charAt(0)?.toUpperCase()}
          </div>
          
          <div>
            <h2 className="font-semibold text-white">{selectedUser.name}</h2>
            <p className="text-xs text-green-400">Online</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <Phone size={20} />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <Video size={20} />
          </button>
          <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Start a conversation</h3>
              <p className="text-gray-400">
                Send a message to {selectedUser.name} to get started.
              </p>
            </div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={msg.id || index}
              className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  msg.senderId === currentUser.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-100'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                <p className={`text-xs mt-1 ${
                  msg.senderId === currentUser.id ? 'text-blue-100' : 'text-gray-400'
                }`}>
                  {formatTime(msg.timestamp)}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message Input */}
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <form onSubmit={handleSendMessage} className="flex items-end gap-3">
          <div className="flex-1 relative">
            <div className="flex items-center gap-2 p-3 bg-gray-700 rounded-lg border border-gray-600 focus-within:border-blue-500 transition-colors">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Message ${selectedUser.name}...`}
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
              />
              
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="p-1 hover:bg-gray-600 rounded transition-colors"
                >
                  <Smile size={20} className="text-gray-400" />
                </button>
                
                <button
                  type="button"
                  className="p-1 hover:bg-gray-600 rounded transition-colors"
                >
                  <Paperclip size={20} className="text-gray-400" />
                </button>
              </div>
            </div>
          </div>
          
          <button
            type="submit"
            disabled={!message.trim()}
            className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  )
}

export default IndividualChat

