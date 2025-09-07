import { io } from 'socket.io-client'

class WebSocketService {
  constructor() {
    this.socket = null
    this.listeners = new Map()
  }

  connect(url = 'http://localhost:3001') {
    if (this.socket) {
      this.disconnect()
    }

    this.socket = io(url, {
      transports: ['websocket'],
      autoConnect: true,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
      timeout: 20000
    })

    this.setupEventListeners()
    return this.socket
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  setupEventListeners() {
    if (!this.socket) return

    // Connection events
    this.socket.on('connect', () => {
      console.log('Connected to server')
      this.emit('connection', { status: 'connected' })
    })

    this.socket.on('disconnect', (reason) => {
      console.log('Disconnected from server:', reason)
      this.emit('connection', { status: 'disconnected', reason })
    })

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error)
      this.emit('connection', { status: 'error', error })
    })

    // Chat events
    this.socket.on('message', (message) => {
      this.emit('message', message)
    })

    this.socket.on('userJoined', (user) => {
      this.emit('userJoined', user)
    })

    this.socket.on('userLeft', (userId) => {
      this.emit('userLeft', userId)
    })

    this.socket.on('onlineUsers', (users) => {
      this.emit('onlineUsers', users)
    })

    // Server/Channel events
    this.socket.on('serverCreated', (server) => {
      this.emit('serverCreated', server)
    })

    this.socket.on('channelCreated', (channel) => {
      this.emit('channelCreated', channel)
    })

    // Game events
    this.socket.on('gameStarted', (gameData) => {
      this.emit('gameStarted', gameData)
    })

    this.socket.on('gameEnded', (gameData) => {
      this.emit('gameEnded', gameData)
    })

    this.socket.on('playerJoinedGame', (player) => {
      this.emit('playerJoinedGame', player)
    })

    this.socket.on('playerLeftGame', (playerId) => {
      this.emit('playerLeftGame', playerId)
    })

    // Individual chat events
    this.socket.on('individualMessage', (message) => {
      this.emit('individualMessage', message)
    })
  }

  // Emit events to server
  joinServer(serverId, user) {
    this.socket?.emit('joinServer', { serverId, user })
  }

  joinChannel(channelId, user) {
    this.socket?.emit('joinChannel', { channelId, user })
  }

  sendMessage(message, channelId, user) {
    this.socket?.emit('sendMessage', {
      message,
      channelId,
      user,
      timestamp: new Date().toISOString()
    })
  }

  createServer(serverName, user) {
    this.socket?.emit('createServer', { serverName, user })
  }

  createChannel(channelName, serverId, user) {
    this.socket?.emit('createChannel', { channelName, serverId, user })
  }

  // Game methods
  startGame(gameType, channelId, user) {
    this.socket?.emit('startGame', { gameType, channelId, user })
  }

  joinGame(gameId, user) {
    this.socket?.emit('joinGame', { gameId, user })
  }

  leaveGame(gameId, user) {
    this.socket?.emit('leaveGame', { gameId, user })
  }

  // Individual chat methods
  joinIndividualChat(userId, targetUserId) {
    this.socket?.emit('joinIndividualChat', { userId, targetUserId })
  }

  sendIndividualMessage(message, receiverId, sender) {
    this.socket?.emit('sendIndividualMessage', {
      message,
      receiverId,
      sender,
      timestamp: new Date().toISOString()
    })
  }

  // Event listener management
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event).push(callback)
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event)
      const index = callbacks.indexOf(callback)
      if (index > -1) {
        callbacks.splice(index, 1)
      }
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => {
        try {
          callback(data)
        } catch (error) {
          console.error(`Error in event listener for ${event}:`, error)
        }
      })
    }
  }

  // Utility methods
  isConnected() {
    return this.socket?.connected || false
  }

  getSocket() {
    return this.socket
  }
}

// Create singleton instance
const webSocketService = new WebSocketService()

export default webSocketService

