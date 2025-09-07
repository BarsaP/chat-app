import React, { useState } from 'react'
import { Hash, Users, Gamepad2, Zap } from 'lucide-react'
import chatIcon from "../assets/speak.png"

const JoinCreateChat = ({ onUserJoin }) => {
    const [formData, setFormData] = useState({
        name: '',
        roomId: '',
        avatar: ''
    })
    const [isCreating, setIsCreating] = useState(false)

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleJoinRoom = () => {
        if (!formData.name.trim() || !formData.roomId.trim()) {
            return
        }

        const userData = {
            id: Date.now().toString(),
            name: formData.name.trim(),
            avatar: formData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=3b82f6&color=ffffff`
        }

        const roomData = {
            id: formData.roomId.trim(),
            name: formData.roomId.trim(),
            type: 'server'
        }

        onUserJoin(userData, roomData)
    }

    const handleCreateRoom = () => {
        if (!formData.name.trim()) {
            return
        }

        const userData = {
            id: Date.now().toString(),
            name: formData.name.trim(),
            avatar: formData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=3b82f6&color=ffffff`
        }

        const roomData = {
            id: `room_${Date.now()}`,
            name: 'My Server',
            type: 'server'
        }

        onUserJoin(userData, roomData)
    }

    const generateRandomRoomId = () => {
        const randomId = Math.random().toString(36).substring(2, 8).toUpperCase()
        setFormData({ ...formData, roomId: randomId })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
            <div className="p-8 bg-gray-800/90 backdrop-blur-sm border border-gray-700 w-full flex flex-col gap-6 max-w-md rounded-xl shadow-2xl">
                {/* Logo and Title */}
                <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <img src={chatIcon} className="w-12 h-12" alt="Chat Icon"/>
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                        Welcome to ChatApp
                    </h1>
                    <p className="text-gray-400">
                        Join the conversation or create your own space
                    </p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 bg-gray-700/50 rounded-lg">
                        <Hash className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                        <p className="text-xs text-gray-300">Channels</p>
                    </div>
                    <div className="p-3 bg-gray-700/50 rounded-lg">
                        <Users className="w-6 h-6 text-green-400 mx-auto mb-2" />
                        <p className="text-xs text-gray-300">Groups</p>
                    </div>
                    <div className="p-3 bg-gray-700/50 rounded-lg">
                        <Gamepad2 className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                        <p className="text-xs text-gray-300">Games</p>
                    </div>
                </div>

                {/* Form */}
                <div className="space-y-4">
                    <div>
                        <label className='block font-medium mb-2 text-white'>
                            Your Name
                        </label>
                        <input
                            type='text'
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Enter your display name"
                            className="w-full bg-gray-700 px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                        />
                    </div>

                    <div>
                        <label className='block font-medium mb-2 text-white'>
                            Room ID
                        </label>
                        <div className="flex gap-2">
                            <input
                                type='text'
                                name="roomId"
                                value={formData.roomId}
                                onChange={handleInputChange}
                                placeholder="Enter room ID"
                                className="flex-1 bg-gray-700 px-4 py-3 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-400"
                            />
                            <button
                                onClick={generateRandomRoomId}
                                className="px-3 py-3 bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors"
                                title="Generate random ID"
                            >
                                <Zap className="w-5 h-5 text-white" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                    <button 
                        onClick={handleJoinRoom}
                        disabled={!formData.name.trim() || !formData.roomId.trim()}
                        className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium text-white transition-colors flex items-center justify-center gap-2"
                    >
                        <Hash className="w-5 h-5" />
                        Join Room
                    </button>
                    
                    <button 
                        onClick={handleCreateRoom}
                        disabled={!formData.name.trim()}
                        className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium text-white transition-colors flex items-center justify-center gap-2"
                    >
                        <Users className="w-5 h-5" />
                        Create New Room
                    </button>
                </div>

                {/* Footer */}
                <div className="text-center text-xs text-gray-500">
                    <p>Real-time chat with gaming integration</p>
                </div>
            </div>
        </div>
    );
};


export default JoinCreateChat
