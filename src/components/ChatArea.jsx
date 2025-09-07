import { useState, useEffect, useRef } from 'react'
import { useChat } from '../context/ChatContext'
import MessageList from './MessageList'
import MessageInput from './MessageInput'
import { Send, Smile, Paperclip, Gamepad2 } from 'lucide-react'

const ChatArea = ({ selectedChannel, selectedServer, user }) => {
  const [message, setMessage] = useState('')
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showGameOptions, setShowGameOptions] = useState(false)
  const messagesEndRef = useRef(null)
  
  const { messages, sendMessage, isConnected } = useChat()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (message.trim() && selectedChannel && user) {
      sendMessage(message, selectedChannel, user)
      setMessage('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(e)
    }
  }

  const channelMessages = messages.filter(msg => msg.channelId === selectedChannel)

  return (
    <div className="flex flex-col h-full bg-gray-900">
      {/* Channel Header */}
      <div className="h-14 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
            #
          </div>
          <div>
            <h2 className="font-semibold capitalize">
              {selectedChannel?.replace('-', ' ') || 'Select a channel'}
            </h2>
            <p className="text-xs text-gray-400">
              {selectedServer} • {channelMessages.length} messages
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGameOptions(true)}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            title="Start Game"
          >
            <Gamepad2 size={20} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        {channelMessages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send size={24} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Welcome to #{selectedChannel}</h3>
              <p className="text-gray-400">
                This is the start of the #{selectedChannel} channel.
              </p>
            </div>
          </div>
        ) : (
          <MessageList messages={channelMessages} currentUser={user} />
        )}
        <div ref={messagesEndRef} />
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
                onKeyPress={handleKeyPress}
                placeholder={`Message #${selectedChannel || 'channel'}`}
                className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
                disabled={!isConnected}
              />
              
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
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
            
            {/* Emoji Picker */}
            {showEmojiPicker && (
              <div className="absolute bottom-full left-0 mb-2 p-3 bg-gray-700 rounded-lg border border-gray-600">
                <div className="grid grid-cols-8 gap-1">
                  {['😀', '😂', '😍', '🤔', '👍', '👎', '❤️', '🎉', '🔥', '💯', '🚀', '⭐'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => {
                        setMessage(prev => prev + emoji)
                        setShowEmojiPicker(false)
                      }}
                      className="p-2 hover:bg-gray-600 rounded transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <button
            type="submit"
            disabled={!message.trim() || !isConnected}
            className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            <Send size={20} />
          </button>
        </form>
        
        {!isConnected && (
          <div className="mt-2 text-sm text-yellow-400">
            Offline mode - messages will be saved locally
          </div>
        )}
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
                ×
              </button>
            </div>
            
            <div className="space-y-3">
              <button className="w-full p-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-left">
                <Gamepad2 className="inline mr-2" size={20} />
                Your Custom Game
              </button>
              <button className="w-full p-3 bg-green-600 hover:bg-green-700 rounded-lg transition-colors text-left">
                <Gamepad2 className="inline mr-2" size={20} />
                Multiplayer Game
              </button>
              <button className="w-full p-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors text-left">
                <Gamepad2 className="inline mr-2" size={20} />
                Chat Game
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChatArea

