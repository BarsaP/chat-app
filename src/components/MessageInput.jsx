import { useState, useRef } from 'react'
import { Send, Smile, Paperclip, Mic, MicOff } from 'lucide-react'

const MessageInput = ({ onSendMessage, placeholder, disabled }) => {
  const [message, setMessage] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showFilePicker, setShowFilePicker] = useState(false)
  const fileInputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      onSendMessage(message)
      setMessage('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Handle file upload logic here
      console.log('File selected:', file.name)
    }
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    // Handle voice recording logic here
  }

  const emojis = ['😀', '😂', '😍', '🤔', '👍', '👎', '❤️', '🎉', '🔥', '💯', '🚀', '⭐', '😊', '😢', '😮', '😡']

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="flex items-end gap-3">
        <div className="flex-1 relative">
          <div className="flex items-center gap-2 p-3 bg-gray-700 rounded-lg border border-gray-600 focus-within:border-blue-500 transition-colors">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={placeholder || 'Type a message...'}
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
              disabled={disabled}
            />
            
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="p-1 hover:bg-gray-600 rounded transition-colors"
                disabled={disabled}
              >
                <Smile size={20} className="text-gray-400" />
              </button>
              
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-1 hover:bg-gray-600 rounded transition-colors"
                disabled={disabled}
              >
                <Paperclip size={20} className="text-gray-400" />
              </button>

              <button
                type="button"
                onClick={toggleRecording}
                className={`p-1 hover:bg-gray-600 rounded transition-colors ${
                  isRecording ? 'text-red-400' : 'text-gray-400'
                }`}
                disabled={disabled}
              >
                {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
            </div>
          </div>
          
          {/* Emoji Picker */}
          {showEmojiPicker && (
            <div className="absolute bottom-full left-0 mb-2 p-3 bg-gray-700 rounded-lg border border-gray-600 shadow-lg">
              <div className="grid grid-cols-8 gap-1">
                {emojis.map((emoji) => (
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
          disabled={!message.trim() || disabled}
          className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors"
        >
          <Send size={20} />
        </button>
      </form>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileUpload}
        className="hidden"
        accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
      />

      {/* Recording indicator */}
      {isRecording && (
        <div className="absolute -top-12 left-0 bg-red-600 text-white px-3 py-1 rounded-lg text-sm flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          Recording...
        </div>
      )}
    </div>
  )
}

export default MessageInput

