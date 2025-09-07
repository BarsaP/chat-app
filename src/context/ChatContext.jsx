import { createContext, useContext, useState, useEffect, useRef } from 'react'
import { io } from 'socket.io-client'

const ChatContext = createContext()

export const useChat = () => {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider')
  }
  return context
}

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([])
  const [isConnected, setIsConnected] = useState(false)
  const [socket, setSocket] = useState(null)
  const [currentRoom, setCurrentRoom] = useState(null)
  const [users, setUsers] = useState([])
  const socketRef = useRef(null)

  useEffect(() => {
    // Initialize socket connection
    const initializeSocket = () => {
      try {
        // Connect to your backend server
        // Replace 'http://localhost:3001' with your actual backend URL
        const newSocket = io('http://localhost:3001', {
          transports: ['websocket'],
          autoConnect: true,
          timeout: 5000, // 5 second timeout
          forceNew: true
        })

        socketRef.current = newSocket
        setSocket(newSocket)

        // Connection event handlers
        newSocket.on('connect', () => {
          console.log('Connected to server')
          setIsConnected(true)
        })

        newSocket.on('disconnect', () => {
          console.log('Disconnected from server')
          setIsConnected(false)
        })

        newSocket.on('connect_error', (error) => {
          console.error('Connection error:', error)
          setIsConnected(false)
        })

        // Set a fallback to enable input after timeout if no backend is running
        const fallbackTimer = setTimeout(() => {
          if (!isConnected) {
            console.log('No backend server detected, enabling offline mode')
            setIsConnected(true) // Enable input for offline testing
          }
        }, 3000) // Wait 3 seconds before enabling offline mode

        // Message event handlers
        newSocket.on('message', (message) => {
          setMessages(prev => [...prev, message])
        })

        newSocket.on('userJoined', (user) => {
          setUsers(prev => [...prev, user])
        })

        newSocket.on('userLeft', (userId) => {
          setUsers(prev => prev.filter(user => user.id !== userId))
        })

        newSocket.on('roomUsers', (roomUsers) => {
          setUsers(roomUsers)
        })

        // Handle reconnection
        newSocket.on('reconnect', () => {
          console.log('Reconnected to server')
          setIsConnected(true)
        })

        // Cleanup timer on successful connection
        newSocket.on('connect', () => {
          clearTimeout(fallbackTimer)
        })

      } catch (error) {
        console.error('Failed to initialize socket:', error)
        setIsConnected(false)
      }
    }

    initializeSocket()

    // Cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
        socketRef.current = null
      }
    }
  }, [])

  const sendMessage = (message, channelId, user) => {
    const messageData = {
      id: Date.now().toString(),
      content: message,
      channelId,
      sender: user,
      timestamp: new Date().toISOString()
    }

    if (socketRef.current && isConnected) {
      // Try to send via WebSocket if connected
      socketRef.current.emit('sendMessage', messageData)
    } else {
      // Offline mode - just add to local state
      console.log('Offline mode: message saved locally')
    }
    
    // Always add message to local state for better UX
    setMessages(prev => [...prev, messageData])
  }

  const joinChannel = (channelId, user) => {
    if (socketRef.current && isConnected) {
      socketRef.current.emit('joinChannel', { channelId, user })
      setCurrentRoom(channelId)
    }
  }

  const leaveChannel = (channelId) => {
    if (socketRef.current && isConnected) {
      socketRef.current.emit('leaveChannel', { channelId })
      setCurrentRoom(null)
    }
  }

  const createServer = (serverData) => {
    if (socketRef.current && isConnected) {
      socketRef.current.emit('createServer', serverData)
    }
  }

  const createChannel = (channelData) => {
    if (socketRef.current && isConnected) {
      socketRef.current.emit('createChannel', channelData)
    }
  }

  const value = {
    messages,
    isConnected,
    socket: socketRef.current,
    currentRoom,
    users,
    sendMessage,
    joinChannel,
    leaveChannel,
    createServer,
    createChannel,
    setMessages
  }

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  )
}
