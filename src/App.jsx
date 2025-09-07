import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import './App.css'
import toast from 'react-hot-toast'
import JoinCreateChat from './components/JoinCreateChat'
import ChatApp from './components/ChatApp'
import { ChatProvider } from './context/ChatContext'

function App() {
  const [user, setUser] = useState(null)
  const [currentRoom, setCurrentRoom] = useState(null)
  const { roomId } = useParams()

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('chatUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  useEffect(() => {
    // If roomId is in URL, set it as current room
    if (roomId && !currentRoom) {
      setCurrentRoom({
        id: roomId,
        name: roomId,
        type: 'server'
      })
    }
  }, [roomId, currentRoom])

  const handleUserJoin = (userData, roomData) => {
    setUser(userData)
    setCurrentRoom(roomData)
    localStorage.setItem('chatUser', JSON.stringify(userData))
    toast.success(`Welcome ${userData.name}!`)
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentRoom(null)
    localStorage.removeItem('chatUser')
    toast.success('Logged out successfully!')
  }

  return (
    <ChatProvider>
      <div className="min-h-screen bg-gray-900">
        {user ? (
          <ChatApp 
            user={user} 
            currentRoom={currentRoom}
            onLogout={handleLogout}
          />
        ) : (
          <JoinCreateChat onUserJoin={handleUserJoin} />
        )}
      </div>
    </ChatProvider>
  )
}

export default App